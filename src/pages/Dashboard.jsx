import SummaryCards from "../components/Dashboard/SummaryCards";
import Charts from "../components/Dashboard/Charts";
import { useFinanceStore } from "../store/financeStore";
import { getInsights } from "../utils/helpers";
import { TrendingUp, PiggyBank, AlertCircle } from "lucide-react";

export default function DashboardPage() {
  const { transactions } = useFinanceStore();
  const insights = getInsights(transactions);

  const insightCards = [
    {
      icon: TrendingUp,
      title: "Monthly Trend",
      value: `${insights.trend > 0 ? "+" : ""}${insights.trend}% vs prev month`,
      color: insights.trend > 0 ? "text-success" : "text-danger",
      bg: insights.trend > 0 ? "bg-success-subtle" : "bg-danger-subtle",
    },
    {
      icon: AlertCircle,
      title: "Top Spend",
      value: `${insights.highestCategory[0]} ($${insights.highestCategory[1]})`,
      color: "text-warning",
      bg: "bg-warning-subtle",
    },
    {
      icon: PiggyBank,
      title: "Total Savings",
      value: `$${insights.savings.toLocaleString()}`,
      color: "text-primary",
      bg: "bg-primary-subtle",
    },
  ];

  return (
    <div className="py-3">
      <SummaryCards transactions={transactions} />
      <div className="row g-4">
        <div className="col-12 col-lg-8">
          <Charts transactions={transactions} />
        </div>
        <div className="col-12 col-lg-4">
          <h5 className="fw-semibold mb-3">Smart Insights</h5>
          <div className="d-flex flex-column gap-3">
            {insightCards.map((item, i) => (
              <div
                key={i}
                className="card border-0 shadow-sm d-flex flex-row align-items-center gap-3 p-3"
              >
                <div className={`p-2 rounded-3 ${item.bg} ${item.color}`}>
                  <item.icon size={20} />
                </div>
                <div>
                  <p className="mb-0 small text-body-secondary">{item.title}</p>
                  <p className="mb-0 fw-semibold">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
