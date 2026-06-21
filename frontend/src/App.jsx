import { useState, useEffect } from "react";
import axios from "axios";

import SearchBar from "./components/SearchBar";
import Watchlist from "./components/Watchlist";

function App() {
  const [ticker, setTicker] = useState("");
  const [loading, setLoading] = useState(false);

  const [connected, setConnected] =
    useState(true);

  const [lastUpdated, setLastUpdated] =
    useState("");

  const [darkMode, setDarkMode] =
    useState(() => {
      const saved =
        localStorage.getItem(
          "darkMode"
        );

      return saved
        ? JSON.parse(saved)
        : false;
    });

  const [watchlist, setWatchlist] =
    useState(() => {
      const saved =
        localStorage.getItem(
          "watchlist"
        );

      return saved
        ? JSON.parse(saved)
        : [];
    });

  useEffect(() => {
    localStorage.setItem(
      "watchlist",
      JSON.stringify(watchlist)
    );
  }, [watchlist]);

  useEffect(() => {
    localStorage.setItem(
      "darkMode",
      JSON.stringify(darkMode)
    );

    document.body.className =
      darkMode
        ? "dark"
        : "light";
  }, [darkMode]);

  const fetchStock = async (
    symbol
  ) => {
    const response =
      await axios.get(
        `https://real-time-stock-watchlist.onrender.com/stock/${symbol}`
      );

    return response.data;
  };

  useEffect(() => {
    const refreshPrices =
      async () => {
        if (
          watchlist.length === 0
        )
          return;

        try {
          const symbols =
            watchlist
              .map(
                (stock) =>
                  stock.symbol
              )
              .join(",");

          const response =
            await axios.get(
              `https://real-time-stock-watchlist.onrender.com/stocks?tickers=${symbols}`
            );

          const updatedStocks =
            response.data;

          setWatchlist(
            (prev) =>
              prev.map(
                (stock) => {
                  const updated =
                    updatedStocks.find(
                      (s) =>
                        s.symbol ===
                        stock.symbol
                    );

                  return updated &&
                    updated.price !==
                      null
                    ? {
                        ...stock,
                        previousPrice:
                          stock.price,
                        price:
                          updated.price,
                      }
                    : stock;
                }
              )
          );

          setConnected(true);

          setLastUpdated(
            new Date().toLocaleTimeString()
          );
        } catch (error) {
          console.error(
            "Refresh failed:",
            error
          );

          setConnected(false);
        }
      };

    refreshPrices();

    const interval =
      setInterval(
        refreshPrices,
        120000
      );

    return () =>
      clearInterval(
        interval
      );
  }, [watchlist.length]);

  const addStock =
    async () => {
      if (!ticker.trim())
        return;

      setLoading(true);

      const symbol =
        ticker.toUpperCase();

      if (
        watchlist.length >= 5
      ) {
        alert(
          "Maximum 5 stocks allowed on free plan"
        );

        setLoading(false);

        return;
      }

      const exists =
        watchlist.some(
          (stock) =>
            stock.symbol ===
            symbol
        );

      if (exists) {
        alert(
          "Stock already added!"
        );

        setLoading(false);

        return;
      }

      try {
        const data =
          await fetchStock(
            symbol
          );

        if (
          !data.results ||
          data.results.length === 0
        ) {
          alert(
            "No market data available for this stock"
          );

          setLoading(false);

          return;
        }

        setWatchlist(
          (prev) => [
            ...prev,
            {
              symbol,
              price:
                data.results[0].c,
            },
          ]
        );

        setTicker("");
      } catch (error) {
        console.error(error);

        alert(
          "Stock not found"
        );
      } finally {
        setLoading(false);
      }
    };

  const removeStock = (
    symbol
  ) => {
    setWatchlist(
      (prev) =>
        prev.filter(
          (stock) =>
            stock.symbol !==
            symbol
        )
    );
  };

  return (
    <div
      className={`min-h-screen p-8 ${
        darkMode
          ? "bg-gray-900"
          : "bg-gray-100"
      }`}
    >
      <div className="max-w-3xl mx-auto">

        <div className="flex justify-end mb-4">
          <button
            onClick={() =>
              setDarkMode(
                !darkMode
              )
            }
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white"
          >
            {darkMode
              ? "☀ Light Mode"
              : "🌙 Dark Mode"}
          </button>
        </div>

        <h1
          className={`text-4xl font-bold text-center mb-2 ${
            darkMode
              ? "text-white"
              : "text-black"
          }`}
        >
          📈 Real-Time Stock Watchlist
        </h1>

        <p
          className={`text-center mb-4 ${
            darkMode
              ? "text-gray-300"
              : "text-gray-600"
          }`}
        >
          📊 Watching{" "}
          {watchlist.length} Stocks
        </p>

        <div className="flex justify-center mb-4">
          <div
            className={`px-4 py-2 rounded-full text-white ${
              connected
                ? "bg-green-500"
                : "bg-red-500"
            }`}
          >
            {connected
              ? "🟢 Market Data Active"
              : "🔴 API Disconnected"}
          </div>
        </div>

        <p
          className={`text-center mb-6 ${
            darkMode
              ? "text-gray-300"
              : "text-gray-500"
          }`}
        >
          Last Updated:{" "}
          {lastUpdated ||
            "Waiting..."}
        </p>

        <SearchBar
          ticker={ticker}
          setTicker={
            setTicker
          }
          addStock={
            addStock
          }
          loading={
            loading
          }
        />

        <Watchlist
          watchlist={
            watchlist
          }
          removeStock={
            removeStock
          }
          darkMode={
            darkMode
          }
        />

      </div>
    </div>
  );
}

export default App;