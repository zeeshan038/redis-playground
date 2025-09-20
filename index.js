const express = require("express");
const client = require("./client");
const { default: axios } = require("axios");

const app = express();

app.get("/get", async (req, res) => {
  try {
    const cachedValue = await client.get("products");
    if (cachedValue) {
      return res.status(200).json({
        message: "data from cache",
        data: JSON.parse(cachedValue),
      });
    }

    const response = await axios.get("https://dummyjson.com/products");

    await client.set("products", JSON.stringify(response.data));
    await client.expire("products", 20);
    return res.status(200).json({
      message: "data fetched",
      data: response.data,
    });
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({ message: "Failed to fetch data" });
  }
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
