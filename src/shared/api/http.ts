
// const axios = require('axios');
// const api = axios.create({ baseURL:'http://localhost:3000/api' });
// module.exports = api;


// لماذا؟

// Axios generic typing
// 
// Autocomplete كامل
import axios from "axios";

export const http = axios.create({
  baseURL: "http://localhost:3000/api",
});

