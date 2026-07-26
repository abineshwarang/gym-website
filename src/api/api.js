import axios from 'axios';


// Set your backend API base URL
const API_BASE_URL = "http://localhost/gym-website/Backend/api";
  // Update this path if needed

// Create an Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Function to send contact form data
export const sendContactForm = async (formData) => {
  try {
    const response = await api.post('/contact.php', formData);
    return response.data;
  } catch (error) {
    console.error('Error sending contact form:', error);
    throw error;
  }
};

export default api;
