import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

export const requestTranslation = async ({
  text,
  targetLanguage,
  strategyType
}) => {
  try {
    const response = await apiClient.post("/translate", {
      text,
      targetLanguage,
      strategyType
    });
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Failed to translate text"
    );
  }
};
