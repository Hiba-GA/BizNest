import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function VendorDetail() {
  const { vendorId } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/api/vendors/${vendorId}/products`)
      .then(res => res.json())
      .then(data => setProducts(data));
  }, [vendorId]);

  return (
    <div>
      <h2>store prodect</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
        {products.map(product => (
          <div
            key={product._id}
            style={{
              padding: "20px",
              border: "1px solid #ccc",
              borderRadius: "10px",
              textAlign: "center",
            }}
          >
            <h3>{product.name}</h3>
            <p>price: {product.price} BD</p>
            <button>add to cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default VendorDetail;
