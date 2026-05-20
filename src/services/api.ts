import axios from 'axios';

// In a real application, this should be handled by a backend/serverless function
// to protect the API key. Since we're in a frontend environment, we'll
// simulate the call or use the key from environment if available.
const API_KEY = import.meta.env.VITE_REMOVE_BG_API_KEY || '';

export const removeBackground = async (imageFile: File): Promise<string> => {
  if (!API_KEY) {
    throw new Error('API Key is missing. Please add VITE_REMOVE_BG_API_KEY to your .env file.');
  }

  const formData = new FormData();
  formData.append('image_file', imageFile);
  formData.append('size', 'auto');

  try {
    const response = await axios.post('https://api.remove.bg/v1.0/removebg', formData, {
      headers: {
        'X-Api-Key': API_KEY,
      },
      responseType: 'blob',
    });

    return URL.createObjectURL(response.data);
  } catch (error: any) {
    console.error('Error removing background:', error);
    if (error.response && error.response.status === 403) {
      throw new Error('Invalid API Key or insufficient credits.');
    }
    throw new Error('Failed to remove background. Please try again.');
  }
};
