import StockCard from "./StockCard";

function Watchlist({
  watchlist,
  removeStock,
}) {
  if (
    watchlist.length === 0
  ) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8 text-center">

        <div className="text-5xl mb-4">
          📈
        </div>

        <h2 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
          No Stocks Added Yet
        </h2>

        <p className="text-gray-500 dark:text-gray-300">
          Search for a ticker
          symbol to start
          tracking stocks.
        </p>

      </div>
    );
  }

  return (
    <div className="space-y-4">

      {watchlist.map(
        (stock) => (
          <StockCard
            key={
              stock.symbol
            }
            stock={stock}
            removeStock={
              removeStock
            }
          />
        )
      )}

    </div>
  );
}

export default Watchlist;