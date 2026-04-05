import { useState, useEffect } from "react";
import { useFinanceStore } from "../store/financeStore";
import TransactionTable from "../components/Transactions/Table";
import TransactionModal from "../components/Transactions/FormModal";
import { Wallet, TrendingUp, TrendingDown } from "lucide-react";
import { formatCurrency } from "../utils/helpers";

export default function TransactionsPage() {
  const { transactions, role, initializeTransactions } = useFinanceStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [summary, setSummary] = useState({ total: 0, income: 0, expense: 0 });

  // Initialize transactions when component mounts
  useEffect(() => {
    console.log("TransactionsPage mounted");
    console.log("Current transactions:", transactions);
    initializeTransactions();
  }, []);

  // Calculate summary whenever transactions change
  useEffect(() => {
    console.log("Recalculating summary, transactions:", transactions);
    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + (parseFloat(t.amount) || 0), 0);

    const expense = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + (parseFloat(t.amount) || 0), 0);

    setSummary({
      total: income - expense,
      income,
      expense,
    });
  }, [transactions]);

  const handleAdd = () => {
    console.log("Adding new transaction");
    setEditData(null);
    setModalOpen(true);
  };

  const handleEdit = (transaction) => {
    console.log("Editing transaction:", transaction);
    setEditData(transaction);
    setModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this transaction?")) {
      console.log("Deleting transaction with ID:", id);
      const { deleteTransaction } = useFinanceStore.getState();
      try {
        deleteTransaction(id);
        console.log("Transaction deleted successfully");
      } catch (error) {
        console.error("Error deleting transaction:", error);
        alert("Error: " + error.message);
      }
    }
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditData(null);
  };

  return (
    <div className="py-4">
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Transactions</h2>
          <p className="text-muted mb-0">Manage your income and expenses</p>
        </div>
        <div className="d-flex gap-2">
          <span
            className={`badge ${role === "admin" ? "bg-primary" : "bg-secondary"} text-capitalize py-2 px-3`}
          >
            {role} Mode
          </span>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body d-flex align-items-center gap-3">
              <div className="bg-primary bg-opacity-10 p-3 rounded-3">
                <Wallet className="text-primary" size={24} />
              </div>
              <div>
                <p className="text-muted mb-1 small">Net Balance</p>
                <h4 className="mb-0 fw-bold">
                  $
                  {summary.total.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })}
                </h4>
              </div>
            </div>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body d-flex align-items-center gap-3">
              <div className="bg-success bg-opacity-10 p-3 rounded-3">
                <TrendingUp className="text-success" size={24} />
              </div>
              <div>
                <p className="text-muted mb-1 small">Total Income</p>
                <h4 className="mb-0 fw-bold text-success">
                  $
                  {summary.income.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })}
                </h4>
              </div>
            </div>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body d-flex align-items-center gap-3">
              <div className="bg-danger bg-opacity-10 p-3 rounded-3">
                <TrendingDown className="text-danger" size={24} />
              </div>
              <div>
                <p className="text-muted mb-1 small">Total Expenses</p>
                <h4 className="mb-0 fw-bold text-danger">
                  $
                  {summary.expense.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })}
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white border-bottom py-3">
          <div className="d-flex justify-content-between align-items-center">
            <h5 className="mb-0 fw-semibold">All Transactions</h5>
            <span className="badge bg-secondary">
              {transactions.length} records
            </span>
          </div>
        </div>
        <div className="card-body p-0">
          <TransactionTable
            role={role}
            onAdd={handleAdd}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </div>

      {/* Transaction Modal */}
      <TransactionModal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        editData={editData}
      />
    </div>
  );
}
