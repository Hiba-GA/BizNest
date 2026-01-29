import { useState, useEffect, useContext } from "react";
import { Link, useParams, useNavigate } from "react-router";
import * as productService from "../../../services/productService";
import { CartContext } from "../../../contexts/CartContext";

import "./ProductDetail.css";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setIsLoading(true);
        const data = await productService.show(id);
        setProduct(data);
      } catch (err) {
        console.error("Error fetching product details:", err);
      } finally {
        setIsLoading(false);
      }
    };
    if (id) fetchProduct();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await productService.deleteOne(id);
        navigate("/products", { replace: true });
      } catch (err) {
        console.error("Deletion failed");
      }
    }
  };

  if (isLoading) return <div className="loader">Loading...</div>;
  if (!product) return <div className="error">Product not found.</div>;

  return (
    <div className="product-container">
      <div className="product-layout">
        
        <div className="product-media">
          {product.images && product.images.length > 0 ? (
            <img src={product.images[0]} alt={product.name} className="main-image" />
          ) : (
            <div className="no-image">No Image Available</div>
          )}
        </div>

        <div className="product-details">
          <h1 className="product-name">{product.name}</h1>
          <div className="price-tag">
            {product.salePrice ? (
              <>
                <span className="current-price">${product.salePrice}</span>
                <span className="old-price">BD{product.price}</span>
              </>
            ) : (
              <span className="current-price">${product.price}</span>
            )}
          </div>

          <p className="description">{product.description}</p>

          <div className="spec-grid">
            <div className="spec-item">
              <strong>Stock:</strong> <span>{product.quantity} units</span>
            </div>
            <div className="spec-item">
              <strong>Status:</strong> 
              <span className={product.status ? "status-in" : "status-out"}>
                {product.status ? "In Stock" : "Out of Stock"}
              </span>
            </div>
          </div>

          <div className="action-area">
            <button 
              className="buy-btn" 
              onClick={() => addToCart(product)}
              disabled={!product.isAvailable || product.stockQty <= 0}
            >
              {product.isAvailable ? "Add to Cart" : "Currently Unavailable"}
            </button>

            <div className="admin-zone">
              <Link to={`/products/${id}/edit`} className="edit-btn">Edit</Link>
              <button onClick={handleDelete} className="delete-btn">Delete</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ProductDetail;