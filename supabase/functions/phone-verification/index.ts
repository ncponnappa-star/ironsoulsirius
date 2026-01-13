import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface SendOTPRequest {
  phone: string;
}

interface VerifyOTPRequest {
  phone: string;
  otp: string;
}

const MSG91_AUTH_KEY = Deno.env.get("MSG91_AUTH_KEY");
const MSG91_TEMPLATE_ID = Deno.env.get("MSG91_TEMPLATE_ID");

serve(async (req: Request) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const action = url.pathname.split("/").pop();

    if (!MSG91_AUTH_KEY || !MSG91_TEMPLATE_ID) {
      throw new Error("MSG91 configuration is missing");
    }

    if (action === "send") {
      // Send OTP
      const { phone }: SendOTPRequest = await req.json();

      if (!phone) {
        throw new Error("Phone number is required");
      }

      // Normalize phone number (ensure it has country code)
      const normalizedPhone = phone.startsWith("+91") 
        ? phone.replace("+", "") 
        : phone.startsWith("91") 
          ? phone 
          : `91${phone}`;

      // Call MSG91 Send OTP API
      const response = await fetch(
        `https://control.msg91.com/api/v5/otp?template_id=${MSG91_TEMPLATE_ID}&mobile=${normalizedPhone}&authkey=${MSG91_AUTH_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const result = await response.json();

      if (result.type === "success") {
        return new Response(
          JSON.stringify({ success: true, message: "OTP sent successfully" }),
          { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
        );
      } else {
        throw new Error(result.message || "Failed to send OTP");
      }
    } else if (action === "verify") {
      // Verify OTP
      const { phone, otp }: VerifyOTPRequest = await req.json();

      if (!phone || !otp) {
        throw new Error("Phone number and OTP are required");
      }

      const normalizedPhone = phone.startsWith("+91")
        ? phone.replace("+", "")
        : phone.startsWith("91")
          ? phone
          : `91${phone}`;

      // Call MSG91 Verify OTP API
      const response = await fetch(
        `https://control.msg91.com/api/v5/otp/verify?mobile=${normalizedPhone}&otp=${otp}&authkey=${MSG91_AUTH_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const result = await response.json();

      if (result.type === "success") {
        // OTP verified - now update user profile if authenticated
        const authHeader = req.headers.get("Authorization");
        if (authHeader?.startsWith("Bearer ")) {
          const supabase = createClient(
            Deno.env.get("SUPABASE_URL")!,
            Deno.env.get("SUPABASE_ANON_KEY")!,
            { global: { headers: { Authorization: authHeader } } }
          );

          const token = authHeader.replace("Bearer ", "");
          const { data: claimsData } = await supabase.auth.getClaims(token);
          
          if (claimsData?.claims?.sub) {
            // Update profile with verified phone
            await supabase
              .from("profiles")
              .update({ 
                phone: `+${normalizedPhone}`,
              })
              .eq("user_id", claimsData.claims.sub);
          }
        }

        return new Response(
          JSON.stringify({ success: true, message: "Phone verified successfully" }),
          { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
        );
      } else {
        throw new Error(result.message || "Invalid OTP");
      }
    } else if (action === "resend") {
      // Resend OTP
      const { phone }: SendOTPRequest = await req.json();

      if (!phone) {
        throw new Error("Phone number is required");
      }

      const normalizedPhone = phone.startsWith("+91")
        ? phone.replace("+", "")
        : phone.startsWith("91")
          ? phone
          : `91${phone}`;

      const response = await fetch(
        `https://control.msg91.com/api/v5/otp/retry?mobile=${normalizedPhone}&authkey=${MSG91_AUTH_KEY}&retrytype=text`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const result = await response.json();

      if (result.type === "success") {
        return new Response(
          JSON.stringify({ success: true, message: "OTP resent successfully" }),
          { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
        );
      } else {
        throw new Error(result.message || "Failed to resend OTP");
      }
    } else {
      throw new Error("Invalid action");
    }
  } catch (error: any) {
    console.error("Phone verification error:", error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
});
