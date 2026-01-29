import axios from "axios";

const BASE_URL = `${import.meta.env.VITE_BACK_END_SERVER_URL}/products`;

// My Products
async function getMyProducts() {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.get(`${BASE_URL}/my`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

// All Products
async function getAllProducts() {
  try {
    const response = await axios.get(BASE_URL);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

// Create Product
async function createProduct(formData) {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.post(BASE_URL, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data.createdProduct;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

// Show Product
async function show(productId) {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.get(`${BASE_URL}/${productId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data.foundProduct;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

// Update Product
async function update(productId, formData) {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.put(`${BASE_URL}/${productId}`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data.updated;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

// Delete Product
async function deleteOne(productId) {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.delete(`${BASE_URL}/${productId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data.message;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export {
  getAllProducts,
  createProduct,
  show,
  deleteOne,
  update,
  getMyProducts,
};
