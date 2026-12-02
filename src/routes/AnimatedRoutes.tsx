import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Home from "./../pages/Home";
import CategoryPage from "./../pages/CategoryPage";
import ProductPage from "./../pages/ProductPage";
import FavoritesPage from "./../pages/FavoritesPage";
import CartPage from "./../pages/CartPage";
import OrderSuccessPage from "../pages/OrderSuccessPage";
import CheckoutPage from "./../pages/CheckoutPage";
import SearchPage from "./../pages/SearchPage";
import ProfilePage from "./../pages/ProfilePage";
import { OrdersList } from "./../components/profile/OrdersList";
import { PersonalDataForm } from "./../components/profile/PersonalDataForm";

import { Navigate } from "react-router-dom";
import NotFound from "./../pages/NotFound";

export default function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/catalog/:id?" element={<CategoryPage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/order-success/:id" element={<OrderSuccessPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/profile" element={<ProfilePage />}>
          <Route index element={<Navigate to="/profile/orders" replace />} />
          <Route path="orders" element={<OrdersList />} />
          <Route path="data" element={<PersonalDataForm />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}