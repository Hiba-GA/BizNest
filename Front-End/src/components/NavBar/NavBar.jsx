import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../../contexts/UserContext";
import { ShoppingCart, User, LogOut, Search, Menu } from "lucide-react";
import './NavBar.css'; 


const NavBar = () => {
  const { user, logout } = useContext(UserContext);
  const navigate = useNavigate();

  const handleProfileClick = () => {
    const profileId = localStorage.getItem("profileId");
    profileId ? navigate(`/profile/${profileId}`) : navigate("/profile/create");
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-left">
          <Link to="/" className="logo-wrapper">
            <img className="logo" src="/images/logo.png" alt="BizNest logo"/>
          </Link>
        </div>

        <div className="nav-center">
          <Link to="/landing">Home</Link>
          <Link to="/vendors">Shop</Link>
          <Link to="/about">About</Link>
          <Link to="/terms">Terms</Link>
        </div>

       <div className="nav-right">

  <Link className="icon-btn" to="/cart">
    <ShoppingCart size={22} />
  </Link>

  {user ? (
    <div className="user-actions">
      <button onClick={handleProfileClick} className="icon-btn">
        <User size={22} />
      </button>
      <button onClick={logout} className="auth-btn logout">
        <LogOut size={16} />
        <span>Sign Out</span>
      </button>
    </div>
  ) : (
    <div className="auth-buttons">
      <Link to="/sign-in" className="login-link">Sign In</Link>
      <Link to="/sign-up" className="auth-btn register">Sign Up</Link>
    </div>
  )}
</div>
      </div>
    </nav>
  );
};

export default NavBar;