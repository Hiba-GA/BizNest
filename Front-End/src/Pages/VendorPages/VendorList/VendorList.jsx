import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import * as vendorService from '../../../services/vendor';
import './VendorList.css';

function VendorList() {
  const [vendors, setVendors] = useState([]);

  useEffect(() => {
    async function getVendors() {
      try {
        const allVendors = await vendorService.getAllVendors();
        setVendors(allVendors);
      } catch (error) {
        console.error("Error fetching vendors:", error);
      }
    }
    getVendors();
  }, []);

  return (
    <div className="vendor-list-container">
      <h2 className="vendor-list-title">Vendor List</h2>
      <ul className="vendor-list">
        {vendors.map((vendor) => (
          <li key={vendor._id} className="vendor-card">
            <Link to={`/vendors/${vendor._id}`} className="vendor-link">
              <span className="vendor-name">{vendor.username}</span>
              <div className="vendor-img-wrapper">
                <img 
                  src={vendor?.profile?.avatar} 
                  alt={vendor.username} 
                  className="vendor-img" 
                  onError={(e) => { e.target }}
                />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default VendorList;