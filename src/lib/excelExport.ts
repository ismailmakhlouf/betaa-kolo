import * as XLSX from "xlsx";
import { budgetData, employeeData, revenueData } from "./dummyData";

export function exportBudgetReport() {
  const wb = XLSX.utils.book_new();

  // Budget sheet
  const budgetSheet = XLSX.utils.json_to_sheet(
    budgetData.map((b) => ({
      "Category": b.category,
      "الفئة": b.categoryAr,
      "Annual Budget (SAR)": b.annual,
      "Q1 Actual (SAR)": b.q1,
      "Q2 Projected (SAR)": b.q2,
    }))
  );
  XLSX.utils.book_append_sheet(wb, budgetSheet, "Annual Budget");

  // Revenue sheet
  const revenueSheet = XLSX.utils.json_to_sheet(
    revenueData.map((r) => ({
      "Month": r.month,
      "الشهر": r.monthAr,
      "Revenue (SAR)": r.revenue,
      "Expenses (SAR)": r.expenses,
      "Net Profit (SAR)": r.profit,
    }))
  );
  XLSX.utils.book_append_sheet(wb, revenueSheet, "Revenue");

  // Employee sheet
  const empSheet = XLSX.utils.json_to_sheet(
    employeeData.map((e) => ({
      "Name": e.nameEn,
      "الاسم": e.name,
      "Department": e.dept,
      "Salary (SAR)": e.salary,
      "Start Date": e.startDate,
      "Status": e.status,
    }))
  );
  XLSX.utils.book_append_sheet(wb, empSheet, "Employees");

  XLSX.writeFile(wb, "BtaKolo_Annual_Report_2026.xlsx");
}
