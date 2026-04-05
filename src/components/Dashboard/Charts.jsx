import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { format, parseISO } from "date-fns";

const COLORS = [
  "#0d6efd",
  "#198754",
  "#ffc107",
  "#dc3545",
  "#6f42c1",
  "#d63384",
];

export default function Charts({ transactions }) {
  const lineData = [...transactions]
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .reduce((acc, t) => {
      const last = acc.length ? acc[acc.length - 1].balance : 0;
      const balance = last + (t.type === "income" ? t.amount : -t.amount);
      return [...acc, { date: format(parseISO(t.date), "MMM dd"), balance }];
    }, []);

  const expenseData = Object.entries(
    transactions
      .filter((t) => t.type === "expense")
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {}),
  ).map(([name, value]) => ({ name, value }));

  return (
    <div className="row g-4">
      <div className="col-12 col-lg-7">
        <div className="card h-100">
          <div className="card-header bg-transparent fw-semibold">
            Balance Trend
          </div>
          <div className="card-body">
            <div style={{ width: "100%", height: "300px" }}>
              <ResponsiveContainer>
                <LineChart data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#dee2e6" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="balance"
                    stroke="#0d6efd"
                    strokeWidth={2}
                    dot={{ r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
      <div className="col-12 col-lg-5">
        <div className="card h-100">
          <div className="card-header bg-transparent fw-semibold">
            Spending Breakdown
          </div>
          <div className="card-body">
            <div style={{ width: "100%", height: "300px" }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={expenseData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {expenseData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val) => `$${val}`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
