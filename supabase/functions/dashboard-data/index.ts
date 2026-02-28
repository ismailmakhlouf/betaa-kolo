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

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const section = url.searchParams.get("section") || "overview";

    let data: Record<string, unknown>;

    switch (section) {
      case "hr": {
        const depts: Record<string, { count: number; totalSalary: number }> = {};
        for (const e of employees) {
          if (!depts[e.dept]) depts[e.dept] = { count: 0, totalSalary: 0 };
          depts[e.dept].count++;
          depts[e.dept].totalSalary += e.salary;
        }
        data = {
          totalEmployees: employees.length,
          monthlyPayroll: employees.reduce((s, e) => s + e.salary, 0),
          departments: Object.entries(depts).map(([name, d]) => ({
            name,
            count: d.count,
            totalSalary: d.totalSalary,
            avgSalary: Math.round(d.totalSalary / d.count),
          })),
          employees,
        };
        break;
      }
      case "finance": {
        const totalBudget = budget.reduce((s, b) => s + b.annual, 0);
        const totalRevenue = revenue.reduce((s, r) => s + r.revenue, 0);
        const totalExpenses = revenue.reduce((s, r) => s + r.expenses, 0);
        data = {
          annualBudget: totalBudget,
          ytdRevenue: totalRevenue,
          ytdExpenses: totalExpenses,
          ytdProfit: totalRevenue - totalExpenses,
          profitMargin: ((totalRevenue - totalExpenses) / totalRevenue * 100).toFixed(1),
          budget,
          revenue,
        };
        break;
      }
      default: {
        const totalSalary = employees.reduce((s, e) => s + e.salary, 0);
        const totalRev = revenue.reduce((s, r) => s + r.revenue, 0);
        const totalExp = revenue.reduce((s, r) => s + r.expenses, 0);
        data = {
          kpis: {
            totalEmployees: employees.length,
            monthlyPayroll: totalSalary,
            annualBudget: budget.reduce((s, b) => s + b.annual, 0),
            ytdRevenue: totalRev,
            ytdExpenses: totalExp,
            ytdProfit: totalRev - totalExp,
            profitMargin: ((totalRev - totalExp) / totalRev * 100).toFixed(1),
          },
          recentRevenue: revenue,
          topBudgetCategories: budget.slice(0, 5),
        };
      }
    }

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("dashboard-data error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
