import { useState, useContext } from "react";
import { useNavigate } from "react-router";
import * as productService from "../../../services/productService";
import CloudinaryMultiUpload from "../../../components/CloudinaryMultiUpload/CloudinaryMultiUpload";
import { UserContext } from "../../../contexts/UserContext";
import "./ProductCreate.css";

const ProductCreate = () => {
  const navigate = useNavigate();
  const { user } = useContext(UserContext);

  const [formState, setFormState] = useState({
    name: "",
    description: "",
    category: "",
    price: 0,
    salePrice: "",
    quantity: 0,
    status: true,
  });

  const [errorMessage, setErrorMessage] = useState("");
  const [imageUrls, setImageUrls] = useState([]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormState({
      ...formState,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");

    if (!formState.name || !formState.description || !formState.category) {
      setErrorMessage("Please fill all required fields.");
      return;
    }

    if (imageUrls.length === 0) {
      setErrorMessage("Please upload at least one image.");
      return;
    }

    try {
      const payload = {
        owner: user._id,
        ...formState,
        price: Number(formState.price),
        quantity: Number(formState.quantity),
        salePrice: formState.salePrice === "" ? null : Number(formState.salePrice),
        images: imageUrls,
        status: formState.status ? "active" : "inactive",
        sku: `SKU-${Date.now()}`,
      };

      const createdProduct = await productService.createProduct(payload);

      if (createdProduct) {
        navigate("/my-products");
      }
    } catch (error) {
      console.error(error);
      setErrorMessage("Create product failed. Please check console for details.");
    }
  };

  return (
    <div className="product-container">
      <div className="product-layout">
        <div className="form-section">
          <h1 className="product-name">Create New Product</h1>
          
          {errorMessage && <p className="productCreateError">{errorMessage}</p>}

          <form className="productCreateForm" onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Product Name</label>
              <input
                name="name"
                type="text"
                value={formState.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label>Description</label>
              <textarea
                name="description"
                className="description-input"
                value={formState.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label>Category</label>
              <input
                name="category"
                type="text"
                placeholder="e.g. Electronics, Food"
                value={formState.category}
                onChange={handleChange}
                required
              />
            </div>

            <div className="spec-grid">
              <div className="input-group">
                <label>Regular Price</label>
                <input
                  name="price"
                  type="number"
                  min={0}
                  value={formState.price}
                  onChange={handleChange}
                  required
                />
              </div>
              {/* <div className="input-group">
                <label>Sale Price</label>
                <input
                  name="salePrice"
                  type="number"
                  min={0}
                  value={formState.salePrice}
                  onChange={handleChange}
                />
              </div> */}
            </div>

            <div className="spec-grid">
              <div className="input-group">
                <label>Stock Quantity</label>
                <input
                  name="quantity"
                  type="number"
                  min={0}
                  value={formState.quantity}
                  onChange={handleChange}
                  required
                />
              </div>
             <div className="input-group">
              <label>Status</label>
              <div className="checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="status"
                    checked={formState.status}
                    onChange={handleChange}
                  />
                  <span>{formState.status ? "Active Listing" : "Inactive Listing"}</span>
                </label>
              </div>
            </div>
            </div>

            <div className="image-upload-section">
              <label>Product Images</label>
              <div className="upload-box">
                <CloudinaryMultiUpload
                  onUploaded={(urls) => setImageUrls(urls)}
                />
              </div>
            </div>

            <div className="action-area">
              <button type="submit" className="buy-btn">Save Product</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductCreate;