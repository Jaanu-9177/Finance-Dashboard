import { format, parseISO } from "date-fns";

export const formatCurrency = (val) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    val,
  );
export const formatDate = (dateStr) =>
  format(parseISO(dateStr), "MMM dd, yyyy");
export const generateId = () =>
  Date.now().toString(36) + Math.random().toString(36).substr(2);

export const getInsights = (transactions) => {
  const expenses = transactions.filter((t) => t.type === "expense");
  const totalExpense = expenses.reduce((s, t) => s + t.amount, 0);
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);
  const categorySpending = expenses.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {});
  const highestCategory = Object.entries(categorySpending).sort(
    (a, b) => b[1] - a[1],
  )[0] || ["N/A", 0];

  const thisMonth = new Date().getMonth();
  const prevMonth = new Date(new Date().setMonth(thisMonth - 1)).getMonth();
  const thisMonthSpend = expenses
    .filter((e) => parseISO(e.date).getMonth() === thisMonth)
    .reduce((s, t) => s + t.amount, 0);
  const prevMonthSpend = expenses
    .filter((e) => parseISO(e.date).getMonth() === prevMonth)
    .reduce((s, t) => s + t.amount, 0);
  const trend =
    prevMonthSpend === 0
      ? "No Data"
      : (((thisMonthSpend - prevMonthSpend) / prevMonthSpend) * 100).toFixed(1);

  return {
    totalExpense,
    totalIncome,
    highestCategory,
    savings: totalIncome - totalExpense,
    trend,
  };
};

export const exportToCSV = (transactions) => {
  const csv = ["Date,Description,Category,Type,Amount\n"]
    .concat(
      transactions.map(
        (t) => `${t.date},${t.description},${t.category},${t.type},${t.amount}`,
      ),
    )
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "transactions.csv";
  link.click();
};
