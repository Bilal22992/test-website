// frontend/src/axios.js
import axios from 'axios';

const instance = axios.create({
  // baseURL: 'http://34.207.137.192:5000',
  baseURL: 'http://localhost:5000',
});

export default instance;
