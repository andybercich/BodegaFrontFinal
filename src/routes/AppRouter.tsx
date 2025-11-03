import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Register } from "../components/screens/Registro/Register/Register";
import { Contact } from "../components/screens/Contact/Contact";
import { Products } from "../components/screens/Productos/Products/Products";
import { Favorites } from "../components/screens/Favorites/Favorites";
import { User } from "../components/screens/User/User";
import { Information } from "../components/screens/Information/Information";
import { WhastsAppBubble } from "../components/ui/WhatsAppBubble/WhastsAppBubble";
import { Home } from "../components/screens/Home/Home";
import { Blog } from "../components/screens/Blog/Blog";
import { ShoppingCart } from "../components/screens/ShoppingCart/ShoppingCart";
import { BlogDetail } from "../components/screens/BlogDetail/BlogDetail";
import { Admin } from "../components/screens/Admin/Admin";
import { ProducDetail } from "../components/screens/Productos/ProductDetail/ProductDetail";
import { ConfirmacionCorreo } from "../components/screens/Registro/ConfirmacionCorreo/ConfirmacionCorreo";
import { Login } from "../components/screens/Registro/Login/Login";
import { SuccessfulPayment } from "../components/screens/StatePayments/SuccessfulPayment/SuccessfulPayment";
import { FailedPayment } from "../components/screens/StatePayments/FailedPayment/FailedPayment";
import { PendingPayment } from "../components/screens/StatePayments/PendingPayment/PendingPayment";
import { useFiltroStore } from "../store/useFiltroStore";

export const AppRouter = () => {
  const location = useLocation();
  const { showFilters } = useFiltroStore();

  const rutaAdmin = ["/admin"];
  const ShowWhastsAppBubble =
    !rutaAdmin.includes(location.pathname) && !showFilters;

  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path="/home" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/products" element={<Products />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/cart" element={<ShoppingCart />} />
        <Route path="/blogs" element={<Blog />} />
        <Route path="/blogs/:id" element={<BlogDetail />} />
        <Route path="/user" element={<User />} />
        <Route path="/information" element={<Information />} />
        <Route
          path="/admin"
          element={
            JSON.parse(localStorage.getItem("user") || "{}")?.rol ===
            "ADMIN" ? (
              <Admin />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route path="/product/:id" element={<ProducDetail />} />
        <Route
          path="/confirmacionCorreo/:mail"
          element={<ConfirmacionCorreo />}
        />
        <Route path="/successful-payment" element={<SuccessfulPayment />} />
        <Route path="/failed-payment" element={<FailedPayment />} />
        <Route path="/pending-payment" element={<PendingPayment />} />
      </Routes>
      {ShowWhastsAppBubble && <WhastsAppBubble />}
    </>
  );
};
