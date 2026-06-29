import axios from "axios";


const API_KEY = "d50a55c623f34972814c5db14d064f10";

const api = axios.create({
  baseURL: "https://api.spoonacular.com/recipes",
});

const withApiKey = (params = {}) => ({
  ...params,
  apiKey: API_KEY,
});

export const searchRecipes = async (query) => {
  try {
    const response = await api.get("/complexSearch", {
      params: withApiKey({
        query,
        number: 12,
        addRecipeInformation: true,
      }),
    });
    return response.data.results;
  } catch (error) {
    console.error("Recipe search failed:", error.response?.data || error.message);
    
  }
};

export const getRecipeDetails = async (id) => {
  try {
    const response = await api.get(`/${id}/information`, {
      params: withApiKey(),
    });
    return response.data;
  } catch (error) {
    console.error("Recipe details failed:", error.response?.data || error.message);
    
  }
};i