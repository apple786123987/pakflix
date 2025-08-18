const express = require("express");
const fetch = require("node-fetch");
const app = express();
const PORT = process.env.PORT || 3000;
require("dotenv").config();

app.use(express.static("."));

app.get("/api/search", async (req, res) => {
  const query = req.query.query || "avengers";
  try {
    const response = await fetch(`https://streaming-availability.p.rapidapi.com/shows/search/title?title=${query}&country=us&show_type=movie&output_language=en`, {
      method: "GET",
      headers: {
        "x-rapidapi-key": process.env.RAPIDAPI_KEY,
        "x-rapidapi-host": "streaming-availability.p.rapidapi.com"
      }
    });
    const data = await response.json();
    res.json({ results: data.result || [] });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch movies" });
  }
});

app.listen(PORT, () => console.log(`Pakflix server running on port ${PORT}`));