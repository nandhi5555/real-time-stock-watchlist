import companyNames from "../data/companyNames";

function StockCard({
  stock,
  removeStock,
}) {
  const priceUp =
    stock.previousPrice &&
    stock.price >
      stock.previousPrice;

  const priceDown =
    stock.previousPrice &&
    stock.price <
      stock.previousPrice;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-5 flex justify-between items-center hover:shadow-lg transition">

      <div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          {stock.symbol}
        </h2>

        <p className="text-sm text-gray-500 dark:text-gray-300">
          {companyNames[
            stock.symbol
          ] ||
            "Unknown Company"}
        </p>
      </div>

      <div className="flex items-center gap-4">

        <div className="text-right">

          <div
            className={`text-2xl font-bold ${
              priceUp
                ? "text-green-600"
                : priceDown
                ? "text-red-600"
                : "text-gray-900 dark:text-white"
            }`}
          >
            ${stock.price}

            {priceUp && " ▲"}

            {priceDown && " ▼"}
          </div>

        </div>

        <button
          onClick={() =>
            removeStock(
              stock.symbol
            )
          }
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
        >
          Remove
        </button>

      </div>

    </div>
  );
}

export default StockCard;