import { useEffect, useState } from "react";
import * as productService from "../../../services/productService"; 
import { useNavigate, useParams } from "react-router-dom";

import CloudinaryMultiUpload from "../../../components/CloudinaryMultiUpload/CloudinaryMultiUpload";
import "./ProductEdit.css"; 

const ProductEdit = () => {
  const [formState, setFormState] = useState(null);
  const [imageUrls, setImageUrls] = useState([]);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const getOneProduct = async (productId) => {
      try {
        const response = await productService.show(productId);
        const data = response.foundProduct || response;
        
        setFormState({
          ...data,
          quantity: data.quantity ?? 0,
          salePrice: data.salePrice ?? 0,
          price: data.price ?? 0,
          status: data.status || "active"
        });
        setImageUrls(data.images || []);
      } catch (err) {
        console.error("Failed to load product", err);
      }
    };
    if (id) getOneProduct(id);
  }, [id]);

  if (!id || !formState) return <h1 className="productEditLoading">Loading...</h1>;

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormState({
      ...formState,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    const payload = {
      owner: formState.owner,
      name: formState.name,
      description: formState.description,
      category: formState.category,
      price: Number(formState.price),
      quantity: Number(formState.quantity), 
      salePrice: Number(formState.salePrice || 0),
      images: imageUrls,
      status: formState.status
    };

    try {
      const updatedProduct = await productService.update(id, payload);
        navigate('/my-products'); 

      
    } catch (error) {
      console.error("Server Error:", error.response?.data);
      alert("Update failed: " + (error.response?.data?.message || "Unauthorized"));
    }
  };

  const handleRemoveImage = (url) => {
    setImageUrls((prev) => prev.filter((img) => img !== url));
  };

  return (
    <div className="productEditPage">
      <h1 className="productEditTitle">Edit Product</h1>

      <form className="productEditForm" onSubmit={handleSubmit}>
        <label>Name</label>
        <input 
          name="name" 
          type="text" 
          value={formState.name || ""} 
          onChange={handleChange} 
        />

        <label>Description</label>
        <input 
          name="description" 
          type="text" 
          value={formState.description || ""} 
          onChange={handleChange}
        />

        <label>Category</label>
        <input 
          name="category" 
          type="text" 
          value={formState.category || ""} 
          onChange={handleChange} 
        />

        <label>Price</label>
        <input 
          name="price" 
          type="number" 
          value={formState.price ?? ""} 
          onChange={handleChange} 
        />

        {/* <label>Sale Price</label>
        <input 
          name="salePrice" 
          type="number" 
          value={formState.salePrice ?? ""} 
          onChange={handleChange}
        /> */}

        <label>Stock Quantity</label>
        <input 
          name="quantity" 
          type="number" 
          value={formState.quantity ?? ""} 
          onChange={handleChange} 
        />

        <label className="productEditCheckboxRow">
          <input 
            type="checkbox" 
            name="status"
            checked={formState.status === "active"} 
            onChange={(e) => setFormState({
              ...formState, 
              status: e.target.checked ? "active" : "inactive"
            })} 
          />
          Available
        </label>

        <h4 className="productEditSubTitle">Images</h4>
        {imageUrls.length > 0 && (
          <div className="productEditImagesGrid">
            {imageUrls.map((url, index) => (
              <div className="productEditImgCard" key={index}>
                <img className="productEditImg" src={url} alt="product" />
                <button type="button" onClick={() => handleRemoveImage(url)}>
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        <CloudinaryMultiUpload onUploaded={(urls) => setImageUrls([...imageUrls, ...urls])}/>

        <button className="productEditButton" type="submit">
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default ProductEdit;