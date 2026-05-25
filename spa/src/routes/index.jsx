import { Routes, Route, Navigate } from "react-router-dom";
import { SimpleLayout } from "../layouts/SimpleLayout";
import { MainLayout } from "../layouts/MainLayout";
import Home from "../modules/public/home";
import Login from "../modules/public/login";
import Register from "../modules/public/register";
import Dashboard from "../modules/private/dashboard";
import Orders from "../modules/private/orders";
import Perfil from "../modules/private/perfil";
import Products from "../modules/private/products";
import Categories from "../modules/private/categories";
import Users from "../modules/private/users";
import Integration from "../modules/private/integration";
import ForgotPassword from "../modules/public/forgot-password";
import ResetPassword from "../modules/public/reset-password";
import Cart from "../modules/public/cart";
import Checkout from "../modules/public/checkout";
import CheckoutSuccess from "../modules/public/checkout/Success";
import NotFound from "../modules/notFound";
import { PrivateRoute } from "./PrivateRoute";
import { PublicRoute } from "./PublicRoute";

/** Define las rutas públicas y privadas de la aplicación. */
function AppRouter() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <SimpleLayout>
            <Home />
          </SimpleLayout>
        }
      />
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <MainLayout>
              <Dashboard />
            </MainLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/orders"
        element={
          <PrivateRoute>
            <MainLayout>
              <Orders />
            </MainLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/perfil"
        element={
          <PrivateRoute>
            <MainLayout>
              <Perfil />
            </MainLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/productos"
        element={
          <PrivateRoute>
            <MainLayout>
              <Products />
            </MainLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/categorias"
        element={
          <PrivateRoute>
            <MainLayout>
              <Categories />
            </MainLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/usuarios"
        element={
          <PrivateRoute>
            <MainLayout>
              <Users />
            </MainLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/integracion"
        element={
          <PrivateRoute>
            <MainLayout>
              <Integration />
            </MainLayout>
          </PrivateRoute>
        }
      />
      <Route
        path="/cart"
        element={
          <SimpleLayout>
            <Cart />
          </SimpleLayout>
        }
      />
      <Route
        path="/checkout"
        element={
          <SimpleLayout>
            <Checkout />
          </SimpleLayout>
        }
      />
      <Route
        path="/checkout/success"
        element={
          <SimpleLayout>
            <CheckoutSuccess />
          </SimpleLayout>
        }
      />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRouter;
