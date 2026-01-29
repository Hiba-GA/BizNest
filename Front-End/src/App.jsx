// App.js
import { Routes, Route, Navigate } from "react-router-dom";

import SignUpForm from "./components/SignUpForm/SignUpForm";
import SignInForm from "./components/SignInForm/SignInForm";
import Landing from "./components/Landing/Landing";
import Dashboard from "./components/Dashboard/Dashboard";

// NavBar
import NavBar from "./components/NavBar/NavBar";
import About from "./Pages/About/About.jsx";
import Terms from './Pages/Terms/Terms.jsx';

// Profile Pages
import ProfileShow from "./Pages/ProfilePages/ProfileShow/ProfileShow.jsx";
import ProfileEdit from "./Pages/ProfilePages/ProfileEdit/ProfileEdit.jsx";
import ProfileCreate from "./Pages/ProfilePages/ProfileCreate/ProfileCreate.jsx";

// Product Pages
import ProductShow from "./Pages/ProductPages/ProductShow/ProductShow.jsx";
import ProductList from "./Pages/ProductPages/ProductList/ProductList.jsx";
import ProductCreate from "./Pages/ProductPages/ProductCreate/ProductCreate.jsx";
import ProductDetail from "./Pages/ProductPages/ProductDetail/ProductDetail.jsx";
import ProductEdit from "./Pages/ProductPages/ProductEdit/ProductEdit.jsx";

// Cart Pages
import Cart from "./Pages/cartpages/CartCard.jsx";
import MyOrders from "./Pages/cartpages/MyOrders.jsx";
import CartSummary from "./components/CartSummary/CartSummary.jsx";
import CartItem from "./components/CartItem/CartItem.jsx";
import OrderCard from "./components/OrderCard/OrderCard.jsx";
import CheckoutBtn from "./components/CheckoutBtn/CheckoutBtn.jsx";

// Vendor Pages
import VendorList from "./Pages/VendorPages/VendorList/VendorList";
import VendorDetail from "./Pages/VendorPages/VendorDetail/VendorDetail";
import VendorProducts from "./Pages/VendorPages/VendorProducts/VendorProducts.jsx";

// Admin/Vendor Pages
import VendorRequest from "./VendorAndAdminPages/VendorRequests.jsx";
import AdminVendorRequests from "./VendorAndAdminPages/AdminVendorRequests.jsx";

import { UserContext } from "./contexts/UserContext";
import { useContext, useState } from "react";
import RequireRole from "./components/accessControl/RequireRole.jsx";

const App = () => {
  const { user } = useContext(UserContext);
  const [totalPrice, setTotalPrice] = useState(0);

  return (
    <div className="page">
      <NavBar />
      <div className="page-content">
        <Routes>
          <Route path="/about" element={<About />} />
          <Route path="/terms" element={<Terms />} />
          {/* Landing / Dashboard */}
          <Route path="/" element={user ? <Dashboard /> : <Landing />} />
          <Route path="/landing" element={<Landing />} />
          
          {/* Auth */}
          <Route path="/sign-up" element={<SignUpForm />} />
          <Route path="/sign-in" element={<SignInForm />} />

          {/* Vendor Pages */}
          <Route path="/vendors" element={<VendorList />} />
          <Route path="/vendors/:vendorId" element={<VendorProducts />} />
          <Route path="/vendors/:vendorId/detail" element={<VendorDetail />} />

          {/* Profile */}
          <Route
            path="/profile/create"
            element={user ? <ProfileCreate /> : <Navigate to="/sign-in" replace />}
          />
          <Route
            path="/profile/:id"
            element={user ? <ProfileShow /> : <Navigate to="/sign-in" replace />}
          />
          <Route
            path="/profile/:id/edit"
            element={user ? <ProfileEdit /> : <Navigate to="/sign-in" replace />}
          />
          {user?.profileId && (
            <Route
              path="/my-profile"
              element={<Navigate to={`/profile/${user.profileId}`} replace />}
            />
          )}

          {/* Vendor / Admin */}
          <Route path="/vendor-request" element={<VendorRequest />} />
          <Route
            path="/admin/vendor-requests"
            element={
              <RequireRole allowedRoles={["admin"]}>
                <AdminVendorRequests />
              </RequireRole>
            }
          />

          {/* Products */}
          <Route path="/my-products" element={<ProductShow />} />
          <Route
            path="/products/new"
            element={
              <RequireRole allowedRoles={["vendor", "admin"]}>
                <ProductCreate />
              </RequireRole>
            }
          />
          <Route
            path="/products/:id/edit"
            element={
              <RequireRole allowedRoles={["vendor", "admin"]}>
                <ProductEdit />
              </RequireRole>
            }
          />
          <Route path="/product/:id" element={<ProductDetail />} />

          {/* Cart / Orders */}
          <Route
            path="/cart"
            element={<Cart totalPrice={totalPrice} setTotalPrice={setTotalPrice} />}
          />
          <Route path="/cart-summary" element={<CartSummary totalPrice={totalPrice} />} />
          <Route path="/checkout-btn" element={<CheckoutBtn />} />
          <Route path="/cart-item" element={<CartItem />} />
          <Route path="/my-orders" element={<MyOrders />} />
          <Route path="/order-card" element={<OrderCard />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
