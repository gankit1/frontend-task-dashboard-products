import API from "./api";

const BASE_URL = "https://jsonplaceholder.typicode.com";

const UserService = {
  /**
   * Fetches all users from the API
   * @returns {Promise<Array>} Array of user objects
   */
  getUsers: async () => {
    try {
      return await API.get(`${BASE_URL}/users`);
    } catch (error) {
      console.error("Error fetching users:", error);
      throw error;
    }
  },

  /**
   * Fetches a specific user by ID
   * @param {number} userId - The ID of the user to fetch
   * @returns {Promise<Object>} User object
   */
  getUserById: async (userId) => {
    try {
      return await API.get(`${BASE_URL}/users/${userId}`);
    } catch (error) {
      console.error(`Error fetching user with ID ${userId}:`, error);
      throw error;
    }
  },

  /**
   * Fetches all posts for a specific user
   * @param {number} userId - The ID of the user whose posts to fetch
   * @returns {Promise<Array>} Array of post objects
   */
  getUserPosts: async (userId) => {
    try {
      return await API.get(`${BASE_URL}/users/${userId}/posts`);
    } catch (error) {
      console.error(`Error fetching posts for user with ID ${userId}:`, error);
      throw error;
    }
  },

  /**
   * Fetches all posts from the API
   * @returns {Promise<Array>} Array of post objects
   */
  getAllPosts: async () => {
    try {
      return await API.get(`${BASE_URL}/posts`);
    } catch (error) {
      console.error("Error fetching all posts:", error);
      throw error;
    }
  },
};

export default UserService;
