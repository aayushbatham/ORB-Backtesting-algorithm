  // [
    //     "2025-12-05T09:16:00+05:30", // timestamp
    //     26000, // open
    //     26025.75, // high
    //     25980.15, // low
    //     26010.55, // close
    //     100, // volume
    //     0, // oi
    // ]

function backtestORBStrategy(candles) {
    // one day = 375 candles
    let isTradeOpen = false;
    const candleInOneDay = 120; // we will trade in this interval only
    const reversedCandles = candles.reverse();

    // high of first five candles
    const high = Math.max(...reversedCandles.slice(0, 5).map(c => c[2]));
    // low of first five candles
    const low = Math.min(...reversedCandles.slice(0, 5).map(c => c[3]));

    // find fair value gap 
    let gapHigh = null;
    let gapLow = null;
    for (let i = 6; i < reversedCandles.length; i++) {

    }
    return { high, low, reversedCandles };
}

// {
//     "results": {
//         "high": 26043.4,
//         "low": 25985.35
//     }
// }

export default backtestORBStrategy;
