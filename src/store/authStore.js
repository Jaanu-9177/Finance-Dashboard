import { create } from "zustand";
import { persist } from "zustand/middleware";
import bcrypt from "bcryptjs";

const USERS_STORAGE_KEY = "findash_users";

// Load users from localStorage or initialize with defaults
const loadUsers = () => {
  const stored = localStorage.getItem(USERS_STORAGE_KEY);
  if (stored) return JSON.parse(stored);

  const defaults = [
    {
      id: "1",
      email: "admin@findash.com",
      password: bcrypt.hashSync("admin123", 10),
      name: "Admin User",
      role: "admin",
      createdAt: new Date().toISOString(),
    },
    {
      id: "2",
      email: "user@findash.com",
      password: bcrypt.hashSync("user123", 10),
      name: "Regular User",
      role: "viewer",
      createdAt: new Date().toISOString(),
    },
  ];
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(defaults));
  return defaults;
};

const saveUsers = (users) =>
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
let users = loadUsers();

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: true,
      error: null,
      resetToken: null,

      initializeAuth: async () => {
        const stored = JSON.parse(localStorage.getItem("finance-app-storage"));
        if (stored?.state?.user) {
          set({
            user: stored.state.user,
            isAuthenticated: true,
            isLoading: false,
          });
          const { useFinanceStore } = await import("./financeStore");
          useFinanceStore.getState().setRole(stored.state.user.role);
        } else {
          set({ isLoading: false });
        }
      },

      login: async (email, password) => {
        set({ isLoading: true, error: null });
        await new Promise((resolve) => setTimeout(resolve, 600));

        const user = users.find(
          (u) => u.email.toLowerCase() === email.toLowerCase(),
        );
        if (!user || !bcrypt.compareSync(password, user.password)) {
          set({ error: "Invalid email or password", isLoading: false });
          throw new Error("Invalid credentials");
        }

        const { password: _, ...safeUser } = user;
        const token = btoa(
          JSON.stringify({
            ...safeUser,
            exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
          }),
        );
        const userData = { ...safeUser, token };

        set({ user: userData, isAuthenticated: true, isLoading: false });
        const { useFinanceStore } = await import("./financeStore");
        useFinanceStore.getState().setRole(user.role);
        return userData;
      },

      register: async (name, email, password, role = "viewer") => {
        set({ isLoading: true, error: null });
        await new Promise((resolve) => setTimeout(resolve, 600));

        if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
          set({ error: "Email already registered", isLoading: false });
          throw new Error("Email exists");
        }

        const newUser = {
          id: Date.now().toString(),
          email,
          password: bcrypt.hashSync(password, 10),
          name,
          role,
          createdAt: new Date().toISOString(),
        };

        users.push(newUser);
        saveUsers(users);

        const { password: _, ...safeUser } = newUser;
        const token = btoa(
          JSON.stringify({
            ...safeUser,
            exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
          }),
        );
        const userData = { ...safeUser, token };

        set({ user: userData, isAuthenticated: true, isLoading: false });
        const { useFinanceStore } = await import("./financeStore");
        useFinanceStore.getState().setRole(role);
        return userData;
      },

      logout: () => {
        set({ user: null, isAuthenticated: false, resetToken: null });
        localStorage.removeItem("finance-app-storage");
      },

      clearError: () => set({ error: null }),

      updateProfile: (updates) => {
        set((state) => ({ user: { ...state.user, ...updates } }));
      },

      updateUserRole: (newRole) => {
        set((state) => {
          const idx = users.findIndex((u) => u.id === state.user.id);
          if (idx !== -1) {
            users[idx] = { ...users[idx], role: newRole };
            saveUsers(users);
          }
          return { user: { ...state.user, role: newRole } };
        });
      },

      // Forgot Password Flow
      requestPasswordReset: async (email) => {
        set({ isLoading: true, error: null });
        await new Promise((resolve) => setTimeout(resolve, 800));

        const user = users.find(
          (u) => u.email.toLowerCase() === email.toLowerCase(),
        );
        if (!user) {
          set({ error: "Email not found", isLoading: false });
          throw new Error("Email not found");
        }

        const token =
          Math.random().toString(36).substring(2, 15) +
          Math.random().toString(36).substring(2, 15);
        const expiry = Date.now() + 15 * 60 * 1000; // 15 minutes

        localStorage.setItem(
          "findash_reset_token",
          JSON.stringify({ token, email, expiry }),
        );
        set({ isLoading: false, resetToken: token });
        return token;
      },

      resetPassword: async (token, newPassword) => {
        set({ isLoading: true, error: null });
        await new Promise((resolve) => setTimeout(resolve, 600));

        const stored = JSON.parse(
          localStorage.getItem("findash_reset_token") || "{}",
        );
        if (
          !stored.token ||
          stored.token !== token ||
          Date.now() > stored.expiry
        ) {
          set({ error: "Invalid or expired reset link", isLoading: false });
          throw new Error("Invalid token");
        }

        const idx = users.findIndex((u) => u.email === stored.email);
        if (idx === -1) throw new Error("User not found");

        users[idx].password = bcrypt.hashSync(newPassword, 10);
        saveUsers(users);
        localStorage.removeItem("findash_reset_token");

        set({ isLoading: false, resetToken: null });
        return true;
      },
    }),
    {
      name: "finance-app-storage",
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
