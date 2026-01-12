import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";

import Login from "./auth/Login";
import Register from "./pages/Register";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Members from "./pages/Members";
import MemberContribution from "./pages/MemberContribution";
import Contributions from "./pages/Contributions";
import Ladger from "./pages/Ladger";

import ProtectedRoute from "./auth/ProtectedRoute";
import AdminOnlyRoute from "./routes/AdminOnlyRoute";
import Analytics from "./pages/Analytics";

export default function App() {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">লোড হচ্ছে...</p>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      {user && <Navbar />}
      <Routes>
        <Route
          path="/"
          element={
            !user ? (
              <Navigate to="/login" replace />
            ) : (
              <Navigate to="/dashboard" replace />
            )
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/registration" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/members"
          element={
            <AdminOnlyRoute>
              <Members />
            </AdminOnlyRoute>
          }
        />
        <Route
          path="/contributions"
          element={
            <AdminOnlyRoute>
              <Contributions />
            </AdminOnlyRoute>
          }
        />

        <Route
          path="/analytics"
          element={
            <AdminOnlyRoute>
              <Analytics />
            </AdminOnlyRoute>
          }
        />
        <Route
          path="/member-contribution"
          element={
            <ProtectedRoute>
              <MemberContribution />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ledger"
          element={
            <ProtectedRoute>
              <Ladger />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
