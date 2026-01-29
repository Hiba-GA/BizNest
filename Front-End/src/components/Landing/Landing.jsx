import { useContext } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../../contexts/UserContext";
import "./Landing.css";

const Landing = () => {
  const { user } = useContext(UserContext);

  return (
    <main className="page">
      <div className="logo-box">
        <img
          className="logo-img"
          src="/images/logo-banner.png"
          alt="BizNest banner"
        />
      </div>

      <h1 className="home-title">Welcome to BizNest</h1>
      <p className="home-subtitle">
        One platform to showcase, manage, and sell your products with ease.
      </p>

      {user && (
        <Link className="vendor-link" to="/vendor-request">
          Want to become a vendor?
        </Link>
      )}

      <div className="home-actions">
        <Link to="/vendors" className="primary-btn">
          View All Products
        </Link>

        {user && (user.role === "vendor" || user.role === "admin") && (
          <Link to="/products/new" className="secondary-btn">
            Add New Product
          </Link>
        )}

        {user && user.role === "admin" && (
          <Link to="/admin/vendor-requests" className="admin-btn">
            Review Vendor Requests
          </Link>
        )}
      </div>
    </main>
  );
};

export default Landing;
