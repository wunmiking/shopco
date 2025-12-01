// src/api/homepage.js
import axios from "@/api/axios";

export const getHomepageSections = async () => {
  return await axios.get("/homepage/sections");
};

export const saveHomepageSections = async (sections) => {
  return await axios.post("/homepage/sections", { sections });
};