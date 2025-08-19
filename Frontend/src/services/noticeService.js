// All Notice related API calls from backend

import axios from 'axios';

const API = 'http://localhost:5000/api/notices';

export const fetchNotices = async () => {
  try {
    const response = await axios.get(API);
    return response.data; // should be an array
  } catch (error) {
    console.error('Error fetching notices:', error.message);
    return [];
  }
};

export const createNotice = async (noticeData) => {
  try {
    const response = await axios.post(API, noticeData);
    return response.data;
  } catch (error) {
    console.error('Error creating notice:', error.message);
    throw error;
  }
};
