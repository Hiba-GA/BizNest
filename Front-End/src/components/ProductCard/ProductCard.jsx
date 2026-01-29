import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../../contexts/CartContext";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const handleClick = () => {
    navigate(`/product/${product._id}`);
  };

  const handleAddToCart = () => {
    addToCart(product);
  };

  const image = Array.isArray(product.images) && product.images.length > 0
      ? product.images[0]
      : "https://via.placeholder.com/300x300.png?text=No+Image";

  const isOutOfStock = product.status === "inactive" || product.quantity <= 0;

  return (
    <div className="card">
      <img src={image} alt={product.name} className="card-img" />

      <div className="card-body">
        <h3 className="card-title">{product.name}</h3>
        {product.sku && <p className="card-sku">{product.sku}</p>}

        <div className="card-price">
          {product.salePrice && product.salePrice > 0 ? (
            <>
              <span className="card-old">{product.price} BD</span>
              <span className="card-sale">{product.salePrice} BD</span>
            </>
          ) : (
            <span>{product.price} BD</span>
          )}
        </div>

        {isOutOfStock && <div className="card-badge">Out of stock</div>}

        <div className="card-stock-info">
            <p>Stock: {product.quantity} units</p>
            <p>Status: {product.status}</p>
        </div>

        <div className="card-actions">
          <button onClick={handleClick}>View Product</button>
          <button onClick={handleAddToCart} disabled={isOutOfStock}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;