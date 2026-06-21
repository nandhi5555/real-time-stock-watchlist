require("dotenv").config();

const express = require("express");
const cors = require("cors");
const axios = require("axios");
const WebSocket = require("ws");

const app = express();

app.use(cors());

// ========================
// WebSocket Server
// ========================

const wss = new WebSocket.Server({
  port: 8080,
});

wss.on("connection", (ws) => {
  console.log("Client Connected");

  ws.on("close", () => {
    console.log("Client Disconnected");
  });
});

// ========================
// Test Route
// ========================

app.get("/", (req, res) => {
  res.send("Backend Running");
});

// ========================
// Single Stock Route
// ========================

app.get("/stock/:ticker", async (req, res) => {
  try {
    const ticker =
      req.params.ticker.toUpperCase();

    const response =
      await axios.get(
        `https://api.polygon.io/v2/aggs/ticker/${ticker}/prev?apiKey=${process.env.POLYGON_API_KEY}`
      );

    res.json(response.data);
  } catch (error) {

    console.log(
      "Polygon Error Status:",
      error.response?.status
    );

    console.log(
      "Polygon Error Data:",
      error.response?.data
    );

    res.status(500).json({
      error: "Failed to fetch stock",
    });
  }
});

// ========================
// Multiple Stocks Route
// ========================

app.get("/stocks", async (req, res) => {
  try {
    const tickers =
      req.query.tickers?.split(",");

    if (
      !tickers ||
      tickers.length === 0
    ) {
      return res.json([]);
    }

    const results =
      await Promise.all(
        tickers.map(
          async (ticker) => {
            try {
              const response =
                await axios.get(
                  `https://api.polygon.io/v2/aggs/ticker/${ticker}/prev?apiKey=${process.env.POLYGON_API_KEY}`
                );

              return {
                symbol:
                  ticker.toUpperCase(),
                price:
                  response.data
                    ?.results?.[0]
                    ?.c || null,
              };

            } catch (error) {

              console.log(
                `Failed for ${ticker}`
              );

              console.log(
                "Status:",
                error.response?.status
              );

              return {
                symbol:
                  ticker.toUpperCase(),
                price: null,
              };
            }
          }
        )
      );

    res.json(results);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error:
        "Failed to fetch stocks",
    });
  }
});

// ========================
// Start Express Server
// ========================

app.listen(5000, () => {
  console.log(
    "Server running on port 5000"
  );
});