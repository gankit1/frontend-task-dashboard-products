import API from "./api";

const BASE_URL = "https://fakestoreapi.com";

const ProductService = {
  /**
   * Fetches all products from the API
   * @returns {Promise<Array>} Array of product objects
   */
  getProducts: async () => {
    try {
      return await API.get(`${BASE_URL}/products`);
    } catch (error) {
      console.error("Error fetching products:", error);
      throw error;
    }
  },

  /**
   * Fetches a specific product by ID
   * @param {number} productId - The ID of the product to fetch
   * @returns {Promise<Object>} Product object
   */
  getProductById: async (productId) => {
    try {
      return await API.get(`${BASE_URL}/products/${productId}`);
    } catch (error) {
      console.error(`Error fetching product with ID ${productId}:`, error);
      throw error;
    }
  },

  /**
   * Fetches all product categories
   * @returns {Promise<Array>} Array of category strings
   */
  getCategories: async () => {
    try {
      return await API.get(`${BASE_URL}/products/categories`);
    } catch (error) {
      console.error("Error fetching product categories:", error);
      throw error;
    }
  },

  /**
   * Fetches products in a specific category
   * @param {string} category - The category to filter by
   * @returns {Promise<Array>} Array of product objects in the category
   */
  getProductsByCategory: async (category) => {
    try {
      return await API.get(`${BASE_URL}/products/category/${category}`);
    } catch (error) {
      console.error(`Error fetching products in category ${category}:`, error);
      throw error;
    }
  },
};

export default ProductService;
