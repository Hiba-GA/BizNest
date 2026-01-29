import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProductsByVendor } from "../../../services/vendor"; 
import ProductCard from "../../../components/ProductCard/ProductCard";
import "./ProductShow.css";

function ProductShow() {
  const navigate = useNavigate();
  const [myProducts, setMyProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function load() {
      try {
        setIsLoading(true);
        
        // 1. Get user data from localStorage
        const userJson = localStorage.getItem("user"); 
        const user = userJson ? JSON.parse(userJson) : null;

        // 2. Validate vendor ID
        if (!user || !user._id) {
          setErrorMessage("Vendor data not found. Please log in again.");
          return;
        }

        // 3. Fetch products using current vendor ID
        const data = await getProductsByVendor(user._id);
        
        // Handle both array response or object containing products array
        const productsList = Array.isArray(data) ? data : (data.products || []);
        setMyProducts(productsList);
        
        setErrorMessage("");
      } catch (err) {
        setErrorMessage("Failed to load your products.");
        console.error("Error loading products:", err);
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  if (isLoading) return <p className="product-loading">Loading...</p>;
  if (errorMessage) return <p className="product-error">{errorMessage}</p>;

  return (
    <div className="my-page">
      <div className="my-header-row">
        <h2 className="my-title">My Products</h2>
        <button
          className="my-new-btn"
          onClick={() => navigate("/products/new")}
        >
          + New Product
        </button>
      </div>

      <div className="my-grid">
        {myProducts.length > 0 ? (
          myProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))
        ) : (
          <p className="no-products">No products found for your account.</p>
        )}
      </div>
    </div>
  );
}

export default ProductShow;