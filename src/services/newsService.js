import axios from 'axios';

const API_URL = 'http://localhost:4000/api/news'; // Update this if your backend differs

// ✅ Create a new post
export const createPost = async (postData) => {
  const response = await axios.post(API_URL, postData);
  return response.data;
};

// ✅ Fetch all posts
export const getAllPosts = async () => {
  const response = await axios.get(API_URL);
  return response.data; 
};
