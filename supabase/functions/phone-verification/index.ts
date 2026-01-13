import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const MSG91_AUTH_KEY = Deno.env.get("MSG91_AUTH_KEY");
const MSG91_TEMPLATE_ID = Deno.env.get("MSG91_TEMPLATE_ID");

const normalizeIndianPhone = (phoneRaw: string) => {
  const digits = phoneRaw.replace(/\D/g, "");
  // Accept 10 digits (India) or 12 digits with 91 prefix
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 12 && digits.startsWith("91")) return digits;
  // Fallback to whatever was provided (as digits)
  return digits;
};

serve(async (req: Request) => {
  // CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    if (!MSG91_AUTH_KEY || !MSG91_TEMPLATE_ID) {
      throw new Error("MSG91 configuration is missing");
    }

    const url = new URL(req.url);
    const actionFromPath = (url.pathname.split("/").pop() ?? "").toLowerCase();

    let payload: Record<string, unknown> = {};
    if (req.method !== "GET" && req.method !== "HEAD") {
      payload = (await req.json().catch(() => ({}))) as Record<string, unknown>;
    }

    const actionFromBody = typeof payload.action === "string" ? payload.action.toLowerCase() : "";

    // invoke("phone-verification") hits /phone-verification, so path doesn't include send/verify/resend.
    // We support either /phone-verification/send or body.action.
    const action = ["send", "verify", "resend"].includes(actionFromPath) ? actionFromPath : actionFromBody;

    if (action === "send") {
      const phone = typeof payload.phone === "string" ? payload.phone : "";
      if (!phone) throw new Error("Phone number is required");

      const normalizedPhone = normalizeIndianPhone(phone);
      if (!normalizedPhone || normalizedPhone.length < 12) throw new Error("Invalid phone number");

      const response = await fetch(
        `https://control.msg91.com/api/v5/otp?template_id=${MSG91_TEMPLATE_ID}&mobile=${normalizedPhone}&authkey=${MSG91_AUTH_KEY}`,
        { method: "POST", headers: { "Content-Type": "application/json" } },
      );

      const result = await response.json();
      if (result.type !== "success") {
        throw new Error(result.message || "Failed to send OTP");
      }

      return new Response(JSON.stringify({ success: true, message: "OTP sent successfully" }), {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    if (action === "verify") {
      const phone = typeof payload.phone === "string" ? payload.phone : "";
      const otp = typeof payload.otp === "string" ? payload.otp : "";
      if (!phone || !otp) throw new Error("Phone number and OTP are required");
      if (!/^\d{4,8}$/.test(otp)) throw new Error("Invalid OTP");

      const normalizedPhone = normalizeIndianPhone(phone);
      if (!normalizedPhone || normalizedPhone.length < 12) throw new Error("Invalid phone number");

      const response = await fetch(
        `https://control.msg91.com/api/v5/otp/verify?mobile=${normalizedPhone}&otp=${otp}&authkey=${MSG91_AUTH_KEY}`,
        { method: "POST", headers: { "Content-Type": "application/json" } },
      );

      const result = await response.json();
      if (result.type !== "success") {
        throw new Error(result.message || "Invalid OTP");
      }

      // Update profile phone if authenticated
      const authHeader = req.headers.get("Authorization");
      if (authHeader?.startsWith("Bearer ")) {
        const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
          global: { headers: { Authorization: authHeader } },
        });

        const token = authHeader.replace("Bearer ", "");
        const { data: claimsData } = await supabase.auth.getClaims(token);

        if (claimsData?.claims?.sub) {
          await supabase.from("profiles").update({ phone: `+${normalizedPhone}` }).eq("user_id", claimsData.claims.sub);
        }
      }

      return new Response(JSON.stringify({ success: true, message: "Phone verified successfully" }), {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    if (action === "resend") {
      const phone = typeof payload.phone === "string" ? payload.phone : "";
      if (!phone) throw new Error("Phone number is required");

      const normalizedPhone = normalizeIndianPhone(phone);
      if (!normalizedPhone || normalizedPhone.length < 12) throw new Error("Invalid phone number");

      const response = await fetch(
        `https://control.msg91.com/api/v5/otp/retry?mobile=${normalizedPhone}&authkey=${MSG91_AUTH_KEY}&retrytype=text`,
        { method: "POST", headers: { "Content-Type": "application/json" } },
      );

      const result = await response.json();
      if (result.type !== "success") {
        throw new Error(result.message || "Failed to resend OTP");
      }

      return new Response(JSON.stringify({ success: true, message: "OTP resent successfully" }), {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    throw new Error("Invalid action");
  } catch (error: any) {
    console.error("Phone verification error:", error);
    return new Response(JSON.stringify({ success: false, error: error?.message || "Unknown error" }), {
      status: 400,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  }
});
