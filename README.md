<!-- # React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project. -->


# 💰 FinDash - Secure Finance Dashboard

A modern, responsive finance dashboard with **complete authentication** and enhanced dark mode.

## 🔐 **Authentication Features**
- **Secure Login/Register** with bcrypt password hashing
- **Role-based Access Control** (Admin/Viewer)
- **Protected Routes** - Redirect if not authenticated
- **Session Management** with localStorage persistence
- **User Profile** management
- **Password Visibility Toggle**
- **Form Validation**

### **Demo Credentials:**
- **Admin:** admin@findash.com / admin123
- **User:** user@findash.com / user123

## 🎨 **Enhanced Dark Mode**
- **High Contrast Text** - All text is clearly visible
- **Better Badge Colors** - Distinct from background
- **Improved Form Controls** - Clear borders and focus states
- **Accessible Color Scheme** - WCAG compliant

## 🛠 Tech Stack
- **Frontend:** React 18 + Vite
- **Styling:** Bootstrap 5.3 (with custom dark mode)
- **State:** Zustand + localStorage persistence
- **Routing:** React Router v6
- **Security:** bcryptjs for password hashing
- **Charts:** Recharts
- **Icons:** Lucide React
- **Animations:** Framer Motion

## 📥 Setup & Installation

```bash
# Clone repository
git clone <Finance-Dashboard>
cd Finance-Dashboard

# Install dependencies
npm install

# Start development server
npm run dev