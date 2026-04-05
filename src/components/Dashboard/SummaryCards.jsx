import { ArrowDownLeft, ArrowUpRight, Wallet } from "lucide-react";
import { formatCurrency } from "../../utils/helpers";

export default function SummaryCards({ transactions }) {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);
  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + t.amount, 0);
  const balance = income - expense;

  const cards = [
    {
      title: "Total Balance",
      value: balance,
      icon: Wallet,
      color: "text-primary",
      bg: "bg-primary-subtle",
    },
    {
      title: "Total Income",
      value: income,
      icon: ArrowDownLeft,
      color: "text-success",
      bg: "bg-success-subtle",
    },
    {
      title: "Total Expenses",
      value: expense,
      icon: ArrowUpRight,
      color: "text-danger",
      bg: "bg-danger-subtle",
    },
  ];

  return (
    <div className="row g-4 mb-4">
      {cards.map((c, i) => (
        <div className="col-12 col-md-4" key={i}>
          <div className={`card h-100 border`}>
            <div className="card-body d-flex justify-content-between align-items-start">
              <div className={`p-3 rounded-3 ${c.bg} ${c.color}`}>
                <c.icon size={24} />
              </div>
            </div>
            <div className="card-body pt-0">
              <p className="text-body-secondary mb-1">{c.title}</p>
              <h3 className="fw-bold mb-0">{formatCurrency(c.value)}</h3>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
