import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import * as vendorService from '../../../services/vendor';
import ProductCard from "../../../components/ProductCard/ProductCard";
import "./VendorProducts.css";

function VendorProducts() {
  const { vendorId } = useParams();
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function getProductsByVendor() {
      try {
        setIsLoading(true);
        const data = await vendorService.getProductsByVendor(vendorId);
        setProducts(data.products || data || []);
        setErrorMessage("");
      } catch (err) {
        setErrorMessage("Failed to load vendor products.");
      } finally {
        setIsLoading(false);
      }
    }
    getProductsByVendor();
  }, [vendorId]);

  if (isLoading) return <p className="vendor-loading">Loading products...</p>;
  if (errorMessage) return <p className="vendor-error">{errorMessage}</p>;

  return (
    <div className="product-page">
      <div className="product-header-row">
        <h2 className="product-title">Vendor Products</h2>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );

  
}

export default VendorProducts;