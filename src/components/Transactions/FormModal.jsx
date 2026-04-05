import { useState, useEffect } from "react";
import { useFinanceStore } from "../../store/financeStore";
import { generateId } from "../../utils/helpers";

export default function TransactionModal({ isOpen, onClose, editData }) {
  const { addTransaction, editTransaction } = useFinanceStore();
  const [form, setForm] = useState({
    description: "",
    amount: "",
    category: "Income",
    type: "income",
    date: new Date().toISOString().split("T")[0],
  });

  useEffect(() => {
    if (editData) setForm({ ...editData, amount: editData.amount.toString() });
    else
      setForm({
        description: "",
        amount: "",
        category: "Income",
        type: "income",
        date: new Date().toISOString().split("T")[0],
      });
  }, [editData, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      amount: parseFloat(form.amount),
      id: editData ? editData.id : generateId(),
    };
    editData ? editTransaction(editData.id, payload) : addTransaction(payload);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="modal show d-block"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      tabIndex="-1"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 shadow">
          <div className="modal-header border-bottom-0 pb-0">
            <h5 className="modal-title">
              {editData ? "Edit Transaction" : "Add Transaction"}
            </h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
            ></button>
          </div>
          <form onSubmit={handleSubmit} className="modal-body">
            <div className="mb-3">
              <label className="form-label">Description</label>
              <input
                required
                type="text"
                className="form-control"
                value={form.description}
                onChange={(e) =>
                  setForm((s) => ({ ...s, description: e.target.value }))
                }
              />
            </div>
            <div className="row g-2 mb-3">
              <div className="col-6">
                <label className="form-label">Amount</label>
                <input
                  required
                  type="number"
                  step="0.01"
                  min="0"
                  className="form-control"
                  value={form.amount}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, amount: e.target.value }))
                  }
                />
              </div>
              <div className="col-6">
                <label className="form-label">Date</label>
                <input
                  required
                  type="date"
                  className="form-control"
                  value={form.date}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, date: e.target.value }))
                  }
                />
              </div>
            </div>
            <div className="row g-2 mb-3">
              <div className="col-6">
                <label className="form-label">Type</label>
                <select
                  className="form-select"
                  value={form.type}
                  onChange={(e) =>
                    setForm((s) => ({
                      ...s,
                      type: e.target.value,
                      category: e.target.value === "income" ? "Income" : "Food",
                    }))
                  }
                >
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
              </div>
              <div className="col-6">
                <label className="form-label">Category</label>
                <select
                  className="form-select"
                  value={form.category}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, category: e.target.value }))
                  }
                >
                  {form.type === "income" ? (
                    <option>Income</option>
                  ) : (
                    [
                      "Food",
                      "Housing",
                      "Transport",
                      "Entertainment",
                      "Utilities",
                      "Health",
                      "Other",
                    ].map((c) => <option key={c}>{c}</option>)
                  )}
                </select>
              </div>
            </div>
            <button type="submit" className="btn btn-primary w-100">
              {editData ? "Save Changes" : "Add Transaction"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
