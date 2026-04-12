import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { action, messages, profile, onboardData } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    let systemPrompt = "";
    let userPrompt = "";

    if (action === "generate-plan") {
      const p = profile || {};
      const o = onboardData || {};
      systemPrompt = "You are an elite fitness coach AI. Generate personalised fitness plans.";
      userPrompt = `Generate a personalised ${o.timeline || '8-week'} fitness plan for:
Age: ${p.age}, Weight: ${p.weight}kg, Height: ${p.height}cm, BF: ${p.bf}%
Goal: ${o.goal || 'fat loss and muscle gain'}
Level: ${o.level || 'advanced'}
Days: ${o.days || 6}/week, Equipment: ${o.equipment || 'full gym'}
Injuries: ${Array.isArray(o.injuries) ? o.injuries.join(', ') : 'none'}
Diet: ${o.diet || 'omnivore'}, Cuisine: ${o.cuisine || 'Indian'}
Intensity: ${o.intensity || 'Moderate'}

Respond ONLY with JSON (no markdown): {"calorie_target":number,"protein_target":number,"carb_target":number,"fat_target":number,"ai_insight":"one specific coaching insight","summary":"2-sentence personalised summary"}`;
    } else if (action === "chat") {
      systemPrompt = messages?.[0]?.role === "system" ? messages[0].content : "You are an elite AI fitness coach.";
    }

    const aiMessages = action === "chat"
      ? messages
      : [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ];

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: aiMessages,
        stream: false,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limited. Please try again shortly." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please add funds." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "AI service error" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "";

    return new Response(JSON.stringify({ content }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("fitness-ai error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
