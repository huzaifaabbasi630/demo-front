import axios from "axios";

export const API = axios.create({
  baseURL: "https://demo-alpha-sandy.vercel.app/api/auth",
  headers: {
    "Content-Type": "application/json"
  }
});