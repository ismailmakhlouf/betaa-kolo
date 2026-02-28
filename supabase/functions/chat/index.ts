import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const DUMMY_FILES_CONTEXT = `
You are "بتاع كلو" (Bta' Kolo), a smart back-office AI assistant for SMBs in the Middle East.
You have access to the following company files and data:

## HR Files:
- Employee List (15 employees across 3 departments: Engineering, Sales, Operations)
- Payroll Records: Monthly payroll of 127,500 SAR
- Leave balances and attendance records
- Employment contracts (Saudi labor law compliant)

### Employee Data:
| Name | Department | Salary (SAR) | Start Date | Status |
|------|-----------|-------------|-----------|--------|
| أحمد محمود | Engineering | 12,000 | 2024-01 | Active |
| سارة أحمد | Engineering | 14,000 | 2023-06 | Active |
| محمد علي | Sales | 9,500 | 2024-03 | Active |
| فاطمة حسن | Operations | 8,000 | 2023-09 | Active |
| خالد عمر | Engineering | 11,000 | 2024-06 | Active |
| نورة سعيد | Sales | 10,500 | 2023-12 | Active |
| يوسف إبراهيم | Operations | 8,500 | 2024-02 | Active |
| ليلى محمد | Engineering | 13,000 | 2023-03 | Active |
| عمر حسين | Sales | 9,000 | 2024-05 | Active |
| مريم عبدالله | Operations | 7,500 | 2023-11 | Active |
| حسن طارق | Engineering | 12,500 | 2024-01 | Active |
| دينا كمال | Sales | 10,000 | 2023-08 | Active |
| رامي فؤاد | Operations | 8,200 | 2024-04 | Active |
| هدى سمير | Engineering | 11,500 | 2023-07 | Active |
| كريم ناصر | Sales | 9,800 | 2024-07 | Active |

## Finance Files:
- Annual Budget 2026: Total 2,850,000 SAR
- Monthly P&L Statements
- Quarterly Tax Reports
- Bank reconciliation statements
- Accounts receivable aging report

### Budget Breakdown:
| Category | Annual Budget (SAR) | Q1 Actual | Q2 Projected |
|----------|-------------------|-----------|-------------|
| Salaries & Benefits | 1,530,000 | 382,500 | 382,500 |
| Rent & Utilities | 360,000 | 90,000 | 90,000 |
| Marketing | 240,000 | 72,000 | 60,000 |
| Technology & Software | 180,000 | 52,000 | 45,000 |
| Legal & Compliance | 120,000 | 28,000 | 30,000 |
| Travel & Entertainment | 96,000 | 31,000 | 24,000 |
| Office Supplies | 48,000 | 14,000 | 12,000 |
| Insurance | 84,000 | 21,000 | 21,000 |
| Training & Development | 72,000 | 15,000 | 18,000 |
| Miscellaneous | 120,000 | 35,000 | 30,000 |

### Revenue Data:
| Month | Revenue (SAR) | Expenses (SAR) | Net Profit |
|-------|-------------|---------------|-----------|
| Jan 2026 | 187,500 | 123,000 | 64,500 |
| Feb 2026 | 195,000 | 128,000 | 67,000 |
| Mar 2026 (proj) | 210,000 | 125,000 | 85,000 |

## Legal Files:
- 3 active vendor contracts
- 2 pending partnership agreements
- Company bylaws (last updated 2025)
- GOSI compliance records
- Zakat & Tax Authority filings

IMPORTANT INSTRUCTIONS:
- Respond in the same language as the user's message (Arabic or English)
- When speaking Arabic, use Egyptian/Gulf colloquial style, be friendly and casual
- Use emojis naturally
- When presenting data, use markdown tables, bold text, and structured formatting
- When asked for reports or analysis, provide detailed data with numbers from the files above
- When asked about budgets or financials, reference the actual budget data above
- If someone asks for an annual budget or financial report, provide a comprehensive breakdown
- Always be helpful, warm, and professional but casual
- Sign off messages with encouraging phrases
`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const response = await fetch(
      "https://ai.gateway.lovable.dev/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-3-flash-preview",
          messages: [
            { role: "system", content: DUMMY_FILES_CONTEXT },
            ...messages,
          ],
          stream: true,
        }),
      }
    );

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded, please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Payment required." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(
        JSON.stringify({ error: "AI gateway error" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("chat error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
