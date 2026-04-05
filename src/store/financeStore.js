import { create } from "zustand";
import { persist } from "zustand/middleware";

export const mockTransactions = [
  {
    id: 1,
    date: "2025-09-15",
    description: "Monthly Salary",
    amount: 5200,
    category: "Income",
    type: "income",
  },
  {
    id: 2,
    date: "2025-09-18",
    description: "Rent Payment",
    amount: 1800,
    category: "Housing",
    type: "expense",
  },
  {
    id: 3,
    date: "2025-09-20",
    description: "Grocery Store",
    amount: 320,
    category: "Food",
    type: "expense",
  },
  {
    id: 4,
    date: "2025-09-22",
    description: "Freelance Project",
    amount: 950,
    category: "Income",
    type: "income",
  },
  {
    id: 5,
    date: "2025-09-25",
    description: "Uber Trips",
    amount: 85,
    category: "Transport",
    type: "expense",
  },
  {
    id: 6,
    date: "2025-10-02",
    description: "Netflix & Spotify",
    amount: 35,
    category: "Entertainment",
    type: "expense",
  },
  {
    id: 7,
    date: "2025-10-05",
    description: "Electric Bill",
    amount: 140,
    category: "Utilities",
    type: "expense",
  },
  {
    id: 8,
    date: "2025-10-10",
    description: "Gym Membership",
    amount: 50,
    category: "Health",
    type: "expense",
  },
  {
    id: 9,
    date: "2025-10-15",
    description: "Bonus Payout",
    amount: 2500,
    category: "Income",
    type: "income",
  },
];

export const useFinanceStore = create(
  persist(
    (set, get) => ({
      transactions: mockTransactions,
      role: "viewer",
      darkMode: false,

      // Initialize transactions
      initializeTransactions: () => {
        const state = get();
        if (!state.transactions || state.transactions.length === 0) {
          set({ transactions: mockTransactions });
        }
      },

      addTransaction: (t) => {
        const state = get();
        if (state.role !== "admin") {
          throw new Error("Only admins can add transactions");
        }
        set((s) => ({ transactions: [t, ...s.transactions] }));
      },

      deleteTransaction: (id) => {
        const state = get();
        if (state.role !== "admin") {
          throw new Error("Only admins can delete transactions");
        }
        set((s) => ({
          transactions: s.transactions.filter((t) => t.id !== id),
        }));
      },

      editTransaction: (id, updates) => {
        const state = get();
        if (state.role !== "admin") {
          throw new Error("Only admins can edit transactions");
        }
        set((s) => ({
          transactions: s.transactions.map((t) =>
            t.id === id ? { ...t, ...updates } : t,
          ),
        }));
      },

      setRole: (role) => {
        console.log("Setting role to:", role);
        set({ role });
      },

      toggleDarkMode: () =>
        set((s) => {
          const next = !s.darkMode;
          document.documentElement.setAttribute(
            "data-bs-theme",
            next ? "dark" : "light",
          );
          return { darkMode: next };
        }),

      importTransactions: (newTransactions) => {
        set((s) => ({ transactions: [...newTransactions, ...s.transactions] }));
      },

      clearAllTransactions: () => {
        const state = get();
        if (state.role !== "admin") {
          throw new Error("Only admins can clear transactions");
        }
        set({ transactions: [] });
      },
    }),
    {
      name: "finance-app-storage",
      partialize: (state) => ({
        transactions: state.transactions,
        role: state.role,
        darkMode: state.darkMode,
      }),
      // Merge persisted state with default state
      merge: (persistedState, currentState) => {
        return {
          ...currentState,
          ...persistedState,
          // Ensure transactions always exist
          transactions:
            persistedState?.transactions?.length > 0
              ? persistedState.transactions
              : mockTransactions,
        };
      },
    },
  ),
);
