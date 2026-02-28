import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const employees = [
  { name: "أحمد محمود", nameEn: "Ahmed Mahmoud", dept: "Engineering", salary: 12000, startDate: "2024-01", status: "Active" },
  { name: "سارة أحمد", nameEn: "Sara Ahmed", dept: "Engineering", salary: 14000, startDate: "2023-06", status: "Active" },
  { name: "محمد علي", nameEn: "Mohammed Ali", dept: "Sales", salary: 9500, startDate: "2024-03", status: "Active" },
  { name: "فاطمة حسن", nameEn: "Fatima Hassan", dept: "Operations", salary: 8000, startDate: "2023-09", status: "Active" },
  { name: "خالد عمر", nameEn: "Khaled Omar", dept: "Engineering", salary: 11000, startDate: "2024-06", status: "Active" },
  { name: "نورة سعيد", nameEn: "Noura Saeed", dept: "Sales", salary: 10500, startDate: "2023-12", status: "Active" },
  { name: "يوسف إبراهيم", nameEn: "Yousef Ibrahim", dept: "Operations", salary: 8500, startDate: "2024-02", status: "Active" },
  { name: "ليلى محمد", nameEn: "Laila Mohammed", dept: "Engineering", salary: 13000, startDate: "2023-03", status: "Active" },
  { name: "عمر حسين", nameEn: "Omar Hussein", dept: "Sales", salary: 9000, startDate: "2024-05", status: "Active" },
  { name: "مريم عبدالله", nameEn: "Maryam Abdullah", dept: "Operations", salary: 7500, startDate: "2023-11", status: "Active" },
  { name: "حسن طارق", nameEn: "Hassan Tarek", dept: "Engineering", salary: 12500, startDate: "2024-01", status: "Active" },
  { name: "دينا كمال", nameEn: "Dina Kamal", dept: "Sales", salary: 10000, startDate: "2023-08", status: "Active" },
  { name: "رامي فؤاد", nameEn: "Rami Fouad", dept: "Operations", salary: 8200, startDate: "2024-04", status: "Active" },
  { name: "هدى سمير", nameEn: "Huda Samir", dept: "Engineering", salary: 11500, startDate: "2023-07", status: "Active" },
  { name: "كريم ناصر", nameEn: "Karim Nasser", dept: "Sales", salary: 9800, startDate: "2024-07", status: "Active" },
];

const budget = [
  { category: "Salaries & Benefits", categoryAr: "الرواتب والمزايا", annual: 1530000, q1: 382500, q2: 382500 },
  { category: "Rent & Utilities", categoryAr: "الإيجار والمرافق", annual: 360000, q1: 90000, q2: 90000 },
  { category: "Marketing", categoryAr: "التسويق", annual: 240000, q1: 72000, q2: 60000 },
  { category: "Technology", categoryAr: "التكنولوجيا", annual: 180000, q1: 52000, q2: 45000 },
  { category: "Legal", categoryAr: "القانونية", annual: 120000, q1: 28000, q2: 30000 },
  { category: "Travel", categoryAr: "السفر", annual: 96000, q1: 31000, q2: 24000 },
  { category: "Supplies", categoryAr: "المستلزمات", annual: 48000, q1: 14000, q2: 12000 },
  { category: "Insurance", categoryAr: "التأمين", annual: 84000, q1: 21000, q2: 21000 },
  { category: "Training", categoryAr: "التدريب", annual: 72000, q1: 15000, q2: 18000 },
  { category: "Miscellaneous", categoryAr: "متنوعة", annual: 120000, q1: 35000, q2: 30000 },
];

const revenue = [
  { month: "Jan 2026", monthAr: "يناير", revenue: 187500, expenses: 123000, profit: 64500 },
  { month: "Feb 2026", monthAr: "فبراير", revenue: 195000, expenses: 128000, profit: 67000 },
  { month: "Mar 2026", monthAr: "مارس", revenue: 210000, expenses: 125000, profit: 85000 },
];

function toCsv(rows: Record<string, unknown>[]): string {
  if (!rows.length) return "";
  const headers = Object.keys(rows[0]);
  const lines = [headers.join(",")];
  for (const row of rows) {
    lines.push(headers.map((h) => {
      const val = String(row[h] ?? "");
      return val.includes(",") || val.includes('"') ? `"${val.replace(/"/g, '""')}"` : val;
    }).join(","));
  }
  return lines.join("\n");
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const type = url.searchParams.get("type") || "all";
    const format = url.searchParams.get("format") || "json";

    let dataset: Record<string, unknown>[];
    let filename: string;

    switch (type) {
      case "employees":
        dataset = employees.map((e) => ({
          Name: e.nameEn, "الاسم": e.name, Department: e.dept,
          "Salary (SAR)": e.salary, "Start Date": e.startDate, Status: e.status,
        }));
        filename = "employees";
        break;
      case "budget":
        dataset = budget.map((b) => ({
          Category: b.category, "الفئة": b.categoryAr,
          "Annual (SAR)": b.annual, "Q1 Actual (SAR)": b.q1, "Q2 Projected (SAR)": b.q2,
        }));
        filename = "budget_2026";
        break;
      case "revenue":
        dataset = revenue.map((r) => ({
          Month: r.month, "الشهر": r.monthAr,
          "Revenue (SAR)": r.revenue, "Expenses (SAR)": r.expenses, "Net Profit (SAR)": r.profit,
        }));
        filename = "revenue_2026";
        break;
      default: {
        // Return all datasets bundled
        if (format === "csv") {
          const sections = [
            "=== EMPLOYEES ===", toCsv(employees.map((e) => ({
              Name: e.nameEn, Department: e.dept, "Salary (SAR)": e.salary, "Start Date": e.startDate,
            }))),
            "", "=== BUDGET ===", toCsv(budget.map((b) => ({
              Category: b.category, "Annual (SAR)": b.annual, "Q1 (SAR)": b.q1, "Q2 (SAR)": b.q2,
            }))),
            "", "=== REVENUE ===", toCsv(revenue.map((r) => ({
              Month: r.month, "Revenue (SAR)": r.revenue, "Expenses (SAR)": r.expenses, "Profit (SAR)": r.profit,
            }))),
          ].join("\n");
          return new Response(sections, {
            headers: {
              ...corsHeaders,
              "Content-Type": "text/csv; charset=utf-8",
              "Content-Disposition": `attachment; filename="btakolo_report_2026.csv"`,
            },
          });
        }
        return new Response(JSON.stringify({ employees, budget, revenue }), {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
    }

    if (format === "csv") {
      return new Response(toCsv(dataset), {
        headers: {
          ...corsHeaders,
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="${filename}.csv"`,
        },
      });
    }

    return new Response(JSON.stringify(dataset), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("export-data error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
