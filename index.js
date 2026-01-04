import express from "express";
import axios from "axios";
import backtestORBStrategy from "./backtestORBStrategy.js";

const app = express();
const PORT = 3000;

const UPSTOX_TOKEN = "eyJ0eXAiOiJKV1QiLCJrZXlfaWQiOiJza192MS4wIiwiYWxnIjoiSFMyNTYifQ.eyJzdWIiOiI0UUE1OUciLCJqdGkiOiI2OTU4MGNlNWZkOWZkYjI0MWFkM2ExMTciLCJpc011bHRpQ2xpZW50IjpmYWxzZSwiaXNQbHVzUGxhbiI6ZmFsc2UsImlhdCI6MTc2NzM3ODE0OSwiaXNzIjoidWRhcGktZ2F0ZXdheS1zZXJ2aWNlIiwiZXhwIjoxNzY3MzkxMjAwfQ.QzfzmymFLOSXTmyx8VmJtkhGOxUH4vcWOQbtjV5tvoU";

const INSTRUMENT_KEY = "NSE_INDEX|Nifty 50";

app.get("/fetch-and-backtest", async (req, res) => {
  try {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - 30);
    
    const formatDate = (date) => date.toISOString().split('T')[0];
    
    const response = await axios.get(
      `https://api.upstox.com/v3/historical-candle/${encodeURIComponent(
        INSTRUMENT_KEY
      )}/minutes/1/${formatDate(endDate)}/${formatDate(startDate)}`,
      {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${UPSTOX_TOKEN}`,
        },
      }
    );

    const candles = response.data.data.candles;

    const results = backtestORBStrategy(candles);

    res.json({ results });  
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).send("Error fetching or backtesting data");
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
