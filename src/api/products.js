import axiosInstance from "@/utils/axios-instance";

export const getProductCategories = async () => {
    return await axiosInstance.get('/products/category-list');
};

export const getAllProducts = async () => {
    return await axiosInstance.get('/products');
};

export const getAllProductsByCategory = async (categoryName) => {
    return await axiosInstance.get(`/products/category/${categoryName}`);
};

export const getASingleProduct = async (productId) => {
    return await axiosInstance.get(`/products/${productId}`); 
};

export const searchProduct = async (searchQuery) => {
    return await axiosInstance.get(`/products/search/?q=${searchQuery}`); 
};
 