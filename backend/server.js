const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
// or use app.use(express.json()) in newer versions of Express
// and app.use(express.urlencoded({ extended: true })) if needed

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/stockMarket")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log("Error connecting to DB:", err));

// STOCKS COLLECTION
const stockSchema = new mongoose.Schema({
  company: String,
  description: String,
  initial_price: Number,
  price_2002: Number,
  price_2007: Number,
  symbol: String,
});

const Stock = mongoose.model("Stock", stockSchema);

// WATCHLIST COLLECTION
const watchlistSchema = new mongoose.Schema({
  company: String,
  description: String,
  initial_price: Number,
  price_2002: Number,
  price_2007: Number,
  symbol: String,
});

const Watchlist = mongoose.model("Watchlist", watchlistSchema);

// GET ALL STOCKS
app.get("/api/stocks", async (req, res) => {
  try {
    const stocks = await Stock.find();
    res.json(stocks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// GET WATCHLIST
app.get("/api/watchlist", async (req, res) => {
  try {
    const list = await Watchlist.find();
    res.json(list);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// ADD TO WATCHLIST
app.post("/api/watchlist", async (req, res) => {
  try {
    const stock = new Watchlist(req.body);
    await stock.save();
    res.json({ message: "Stock added to watchlist successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// START SERVER
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
