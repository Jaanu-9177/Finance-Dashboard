import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ArrowUpDown,
  Download,
  Plus,
  Edit2,
  Trash2,
  Filter,
} from "lucide-react";
import { useFinanceStore } from "../../store/financeStore";
import { formatCurrency, formatDate, exportToCSV } from "../../utils/helpers";

export default function TransactionTable({ onAdd, onEdit, onDelete, role }) {
  const { transactions } = useFinanceStore();
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCat, setFilterCat] = useState("all");
  const [sort, setSort] = useState({ key: "date", dir: "desc" });
  const [isInitialized, setIsInitialized] = useState(false);

  // Debug logging
  useEffect(() => {
    console.log("TransactionTable - transactions received:", transactions);
    console.log("TransactionTable - role:", role);
    setIsInitialized(true);
  }, [transactions, role]);

  // Get unique categories
  const categories = useMemo(() => {
    if (!transactions || transactions.length === 0) return [];
    const cats = [
      ...new Set(transactions.map((t) => t.category).filter(Boolean)),
    ];
    console.log("Categories:", cats);
    return cats;
  }, [transactions]);

  // Filter and sort transactions
  const filteredTransactions = useMemo(() => {
    if (!transactions || transactions.length === 0) {
      console.log("No transactions to filter");
      return [];
    }

    let result = [...transactions];

    // Apply search filter
    if (search.trim()) {
      const searchLower = search.toLowerCase();
      result = result.filter(
        (t) =>
          (t.description &&
            t.description.toLowerCase().includes(searchLower)) ||
          (t.category && t.category.toLowerCase().includes(searchLower)),
      );
    }

    // Apply type filter
    if (filterType !== "all") {
      result = result.filter((t) => t.type === filterType);
    }

    // Apply category filter
    if (filterCat !== "all") {
      result = result.filter((t) => t.category === filterCat);
    }

    // Apply sorting
    result.sort((a, b) => {
      let aVal, bVal;

      if (sort.key === "amount") {
        aVal = parseFloat(a.amount) || 0;
        bVal = parseFloat(b.amount) || 0;
      } else if (sort.key === "date") {
        aVal = new Date(a.date || 0);
        bVal = new Date(b.date || 0);
      } else {
        aVal = a[sort.key] || "";
        bVal = b[sort.key] || "";
      }

      if (sort.dir === "asc") {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    console.log("Filtered transactions:", result);
    return result;
  }, [transactions, search, filterType, filterCat, sort]);

  const handleSort = (key) => {
    setSort((prev) => ({
      key,
      dir: prev.key === key && prev.dir === "desc" ? "asc" : "desc",
    }));
  };

  if (!isInitialized) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="p-3">
      {/* Filters */}
      <div className="d-flex flex-wrap gap-2 mb-3 align-items-center justify-content-between">
        <div className="d-flex flex-wrap gap-2 flex-grow-1">
          {/* Search */}
          <div
            className="position-relative"
            style={{ minWidth: "200px", maxWidth: "300px" }}
          >
            <Search
              size={16}
              className="position-absolute top-50 start-0 translate-middle-y ms-2 text-muted"
            />
            <input
              type="text"
              className="form-control ps-4"
              placeholder="Search transactions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Type Filter */}
          <select
            className="form-select"
            style={{ width: "auto", minWidth: "130px" }}
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          {/* Category Filter */}
          <select
            className="form-select"
            style={{ width: "auto", minWidth: "150px" }}
            value={filterCat}
            onChange={(e) => setFilterCat(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Actions */}
        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-secondary btn-sm d-flex align-items-center gap-1"
            onClick={() => exportToCSV(filteredTransactions)}
            title="Export to CSV"
          >
            <Download size={16} />
            <span className="d-none d-sm-inline">CSV</span>
          </button>
          {role === "admin" && (
            <button
              className="btn btn-primary btn-sm d-flex align-items-center gap-1"
              onClick={onAdd}
            >
              <Plus size={16} />
              <span className="d-none d-sm-inline">Add</span>
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th
                className="fw-semibold cursor-pointer"
                onClick={() => handleSort("date")}
                style={{ cursor: "pointer", minWidth: "120px" }}
              >
                Date
                <ArrowUpDown size={14} className="ms-1 text-muted" />
              </th>
              <th className="fw-semibold" style={{ minWidth: "200px" }}>
                Description
              </th>
              <th className="fw-semibold">Category</th>
              <th className="fw-semibold">Type</th>
              <th
                className="fw-semibold text-end cursor-pointer"
                onClick={() => handleSort("amount")}
                style={{ cursor: "pointer", minWidth: "120px" }}
              >
                Amount
                <ArrowUpDown size={14} className="ms-1 text-muted" />
              </th>
              <th
                className="fw-semibold text-center"
                style={{ minWidth: "100px" }}
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-5">
                  <div className="text-muted mb-2">
                    <Filter size={48} className="opacity-25" />
                  </div>
                  <h5 className="text-muted mb-2">No transactions found</h5>
                  <p className="text-muted small mb-3">
                    {transactions.length === 0
                      ? "Get started by adding your first transaction"
                      : "Try adjusting your filters"}
                  </p>
                  {role === "admin" && transactions.length === 0 && (
                    <button className="btn btn-primary" onClick={onAdd}>
                      <Plus size={16} className="me-2" />
                      Add Transaction
                    </button>
                  )}
                </td>
              </tr>
            ) : (
              <AnimatePresence>
                {filteredTransactions.map((transaction, index) => (
                  <motion.tr
                    key={transaction.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ delay: index * 0.03 }}
                    className={
                      transaction.type === "income"
                        ? "table-success-subtle"
                        : "table-danger-subtle"
                    }
                  >
                    <td className="text-muted">
                      {formatDate(transaction.date)}
                    </td>
                    <td className="fw-medium">{transaction.description}</td>
                    <td>
                      <span className="badge bg-secondary bg-opacity-10 text-body border">
                        {transaction.category}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          transaction.type === "income"
                            ? "bg-success bg-opacity-25 text-success border border-success"
                            : "bg-danger bg-opacity-25 text-danger border border-danger"
                        }`}
                      >
                        {transaction.type}
                      </span>
                    </td>
                    <td
                      className={`text-end fw-bold ${
                        transaction.type === "income"
                          ? "text-success"
                          : "text-danger"
                      }`}
                    >
                      {transaction.type === "income" ? "+" : "-"}
                      {formatCurrency(transaction.amount)}
                    </td>
                    <td className="text-center">
                      {role === "admin" ? (
                        <div className="d-flex justify-content-center gap-1">
                          <button
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => onEdit(transaction)}
                            title="Edit"
                          >
                            <Edit2 size={14} />
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => onDelete(transaction.id)}
                            title="Delete"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ) : (
                        <span className="text-muted">—</span>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top">
        <small className="text-muted">
          Showing {filteredTransactions.length} of {transactions.length}{" "}
          transactions
        </small>
        {role !== "admin" && (
          <span className="badge bg-warning text-dark">Read-only mode</span>
        )}
      </div>
    </div>
  );
}
