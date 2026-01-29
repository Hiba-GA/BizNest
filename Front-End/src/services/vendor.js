import axios from "axios";

const BASE_URL = `${import.meta.env.VITE_BACK_END_SERVER_URL}/vendor`;


export function getAuthHeaders() {
  const token = localStorage.getItem("token");
  return {
    Authorization: `Bearer ${token}`,
  };
}

export async function getLatest() {
  const response = await axios.get(`${BASE_URL}/request/latest`, { headers: getAuthHeaders(),});
  return response.data; 
}

export async function createRequest(formData) {
  const response = await axios.post(`${BASE_URL}/request`, formData, {
    headers: {...getAuthHeaders(),"Content-Type": "application/json",},
  });
  return response.data; 
}

export async function getLatestRequest() {
  try {
    const response = await axios.get(`${BASE_URL}/request/latest`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (err) {
    console.error("Failed to get latest vendor request:", err);
    throw err;
  }
}


export async function createVendorRequest(formData) {
  try {
    const response = await axios.post(`${BASE_URL}/request`, formData, {
      headers: {
        ...getAuthHeaders(),
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (err) {
    console.error("Failed to create vendor request:", err);
    throw err;
  }
}


export async function getAllVendors() {
  try {
    const res = await axios.get(BASE_URL, {
      headers: getAuthHeaders(),
    });
    return res.data;
  } catch (err) {
    console.error("Failed to get all vendors:", err);
    throw err;
  }
}


export async function getVendorById(vendorId) {
  try {
    const res = await axios.get(`${BASE_URL}/${vendorId}`, {
      headers: getAuthHeaders(),
    });
    return res.data;
  } catch (err) {
    console.error(`Failed to get vendor ${vendorId}:`, err);
    throw err;
  }
}


export async function getProductsByVendor(vendorId) {
  try {
    const res = await axios.get(`${BASE_URL}/${vendorId}/products`,{
      headers: getAuthHeaders(),
    } );
    return res.data;
  } catch (err) {
    console.error(`Failed to get products for vendor ${vendorId}:`, err);
    throw err;
  }
}

