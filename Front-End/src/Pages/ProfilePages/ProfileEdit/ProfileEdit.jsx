import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import * as profileService from "../../../services/profile";
import './ProfileEdit.css';

const ProfileEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ phone: "", address: "", avatar: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const profile = await profileService.show(id);
        setForm({
          phone: profile.phone || "",
          address: profile.address || "",
          avatar: profile.avatar || "",
        });
        setLoading(false);
      } catch (err) {
        console.error("Failed to load profile:", err);
        setMessage("Unable to load profile. Please try again.");
        setLoading(false);
      }
    };
    fetchProfile();
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const updated = await profileService.update(id, form);
      navigate(`/profile/${updated._id}`);
    } catch (err) {
      console.error("Error in profile update service:", err);
      setMessage("Failed to update profile. Please try again.");
    }
  };

  return (
   <main className="profile-edit-page">
  <div className="glass-card">
    <div className="edit-header">
      <div className="title-stack">
        <h2>Settings</h2>
        <p>Update your personal identity</p>
      </div>
      <div className="profile-preview-circle">
        <img src={form.avatar} alt="Preview" />
        <div className="status-dot"></div>
      </div>
    </div>

    <form onSubmit={handleSubmit} className="modern-form">
      <div className="input-grid">
        <div className="input-box">
          <label><span className="icon">📞</span> Phone Number</label>
          <input
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="e.g. +973 3300 0000"
            required
          />
        </div>

        <div className="input-box">
          <label><span className="icon">📍</span> Address</label>
          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Street, City, Country"
            required
          />
        </div>

        <div className="input-box full-width">
          <label><span className="icon">🖼️</span> Avatar Image Link</label>
          <input
            name="avatar"
            value={form.avatar}
            onChange={handleChange}
            placeholder="https://image-link.com/photo.jpg"
            required
          />
        </div>
      </div>

      <div className="form-footer">
        <button type="button" className="btn-secondary" onClick={() => navigate(-1)}>Discard</button>
        <button type="submit" className="btn-primary">Save Changes</button>
      </div>
    </form>
  </div>
</main>

  );
};

export default ProfileEdit;
