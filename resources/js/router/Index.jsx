import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import About from '../components/AboutusPage';
import LoginPage from '../components/LoginPage';
import RegisterPage from '../components/RegisterPage';
import { DashboardPage } from '../components/DashboardPage';
import { ProductPage } from '../components/ProductPage';
import { LogoutPage } from '../components/LogoutPage';
import { CategoriesPage } from '../components/CategoriesPage';
import  HomePage from '../components/mainsite/Homepage';

// 🔐 Auth guard for Sanctum
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" />;
};

const Index = () => {
  return (
    <Routes>

      {/* Public Routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/about" element={<About />} />

      {/* Protected Routes */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <DashboardPage />
          </PrivateRoute>
        }
      />

      <Route
        path="/products"
        element={
          <PrivateRoute>
            <ProductPage />
          </PrivateRoute>
        }
      />

      <Route
        path="/categories"
        element={
          <PrivateRoute>
            <CategoriesPage />
          </PrivateRoute>
        }
      />

      <Route
        path="/logout"
        element={
          <PrivateRoute>
            <LogoutPage />
          </PrivateRoute>
        }
      />

    </Routes>
  );
};

export default Index;
