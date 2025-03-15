import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import AdminLayout from "layouts/admin";
import AuthLayout from "layouts/auth";
import Branches from "views/admin/branches";
import ForgotPassword from "views/auth/ForgotPassword"; // Import the component

// Mock function to check if the user is authenticated
const isAuthenticated = () => {
  return !!localStorage.getItem("token"); // Replace with your actual auth check logic
};

const App = () => {
  return (
    <Routes>
      <Route path="/add-branch" element={<ProtectedRoute component={Branches} />} />
      <Route path="auth/*" element={<AuthLayout />} />
      <Route path="admin/*" element={<ProtectedRoute component={AdminLayout} />} />
      <Route path="/forgotpassword" element={<ForgotPassword />} /> {/* ✅ Add this route */}
      <Route path="/" element={<Navigate to={isAuthenticated() ? "/admin" : "/auth/sign-in"} replace />} />
    </Routes>
  );
};

// Higher-order component for protected routes
const ProtectedRoute = ({ component: Component }: { component: React.ComponentType }) => {
  return isAuthenticated() ? <Component /> : <Navigate to="/auth/sign-in" replace />;
};

export default App;
