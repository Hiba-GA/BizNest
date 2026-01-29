import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import * as profileService from "../../../services/profile";
import './ProfileShow.css'

const ProfileShow = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    profileService
      .show(id)
      .then(setProfile)
      .catch((err) => {
        console.error("Failed to fetch profile:", err);
        setError("Unable to load profile.");
      });
  }, [id]);

  const handleDelete = async () => {
    try {
      await profileService.deleteOne(id);
      navigate("/");
    } catch (err) {
      console.error("Delete failed:", err);
      setError("Unable to delete profile.");
    }
  };

  if (error) return <h1 style={{ color: "crimson" }}>{error}</h1>;
  if (!profile) return <h1>Loading...</h1>;

  return (
  <div className="profile-page">
    <div className="profile-wrapper">
      
      <aside className="profile-sidebar">
        <div className="avatar-section">
          <div className="avatar-glow">
            <img src={profile.avatar} alt="Profile" className="avatar" />
          </div>
          <div className="user-badge">Vendor Member</div>
        </div>

        <nav className="sidebar-nav">
          <button onClick={() => navigate('/admin/vendor-requests')} className="nav-item">
            <span className="icon">📊</span> Dashboard
          </button>
          <button onClick={() => navigate('/vendor-request')} className="nav-item">
            <span className="icon">✉️</span> Vendor Request
          </button>
          <button onClick={() => navigate('/my-products')} className="nav-item">
            <span className="icon">📦</span> My Products
          </button>
          <button onClick={() => navigate('/my-orders')} className="nav-item">
            <span className="icon">🛒</span> My Orders
          </button>
          
          <div className="nav-divider"></div>
          
          <Link to={`/profile/${id}/edit`} className="nav-item edit-link">
            <span className="icon">⚙️</span> Edit Profile
          </Link>
          <button onClick={handleDelete} className="nav-item delete-btn">
            <span className="icon">🗑️</span> Delete Account
          </button>
        </nav>
      </aside>

      
      <main className="profile-main">
        <header className="main-header">
          <h1>Profile Overview</h1>
          <p>Manage your account settings and contact details.</p>
        </header>

        <section className="info-cards-container">
          <div className="info-card">
            <div className="card-icon">📞</div>
            <div className="card-data">
              <label>Phone Number</label>
              <p>{profile.phone || "Not Provided"}</p>
            </div>
          </div>

          <div className="info-card">
            <div className="card-icon">📍</div>
            <div className="card-data">
              <label>Office Address</label>
              <p>{profile.address || "No Address Set"}</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  </div>
);
};

export default ProfileShow;
