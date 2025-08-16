/**
 * Base API module with common functionality for API requests
 */

const API = {
  /**
   * Performs a GET request to the specified endpoint
   * @param {string} url - The API endpoint to fetch data from
   * @returns {Promise} - Promise that resolves to the JSON response
   */
  get: async (url) => {
    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("API GET Error:", error);
      throw error;
    }
  },

  /**
   * Performs a POST request to the specified endpoint
   * @param {string} url - The API endpoint
   * @param {Object} data - The data to send in the request body
   * @returns {Promise} - Promise that resolves to the JSON response
   */
  post: async (url, data) => {
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("API POST Error:", error);
      throw error;
    }
  },
};

export default API;
