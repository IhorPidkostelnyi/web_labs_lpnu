import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000';

export const fetchTrees = async (search = '', priceFilter = 'all') => {
  try {
    const response = await axios.get(`${API_URL}/items`, {
      params: {
        search: search,
        price_filter: priceFilter
      }
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching trees:", error);
    throw error;
  }
};

export const fetchTreeById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/items/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching tree details:", error);
    throw error;
  }
};
  