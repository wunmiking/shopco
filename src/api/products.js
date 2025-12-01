// import axiosInstance from "@/utils/axiosInstance";
import axios from "axios";

export const getProductCategories = async () => {
    return await axios.get('/products/category-list');
};

// export const getAllProducts = async () => {
//     return await axiosInstance.get('/products');
// };

export const getAllProductsByCategory = async (categoryName) => {
    return await axios.get(`/products/category/${categoryName}`);
};

export const getASingleProduct = async (productId) => {
    return await axios.get(`/products/${productId}`); 
};

export const searchProduct = async (searchQuery) => {
    return await axios.get(`/products/search/?q=${searchQuery}`); 
};
 
export const createProduct = async (payload) => {
  return await axios.post("/products", payload);
};

export const updateProduct = async (productId, payload) => {
  return await axios.put(`/products/${productId}`, payload);
};

export const deleteProduct = async (productId) => {
  return await axios.delete(`/products/${productId}`);
};

// api/products.js

// Fetch all products (your existing one)
export async function getAllProducts(limit = 20) {
  const res = await fetch(`https://dummyjson.com/products?limit=${limit}`);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

// Fetch fashion-only products
export async function getFashionProducts(limit = 20) {
  const categories = [
    "mens-shirts",
    "mens-shoes",
    "mens-watches",
    "womens-dresses",
    "womens-shoes",
    "womens-watches",
    "sunglasses",
    "tops",
    "womens-bags",
    "womens-jewellery",
  ];

  try {
    const results = await Promise.all(
      categories.map(async (cat) => {
        const res = await fetch(
          `https://dummyjson.com/products/category/${cat}?limit=${limit}`
        );
        if (!res.ok) throw new Error("Failed to fetch " + cat);
        const data = await res.json();
        return data.products;
      })
    );

    return results.flat(); // combine into one array
  } catch (error) {
    console.error("getFashionProducts error:", error);
    throw error;
  }
}

