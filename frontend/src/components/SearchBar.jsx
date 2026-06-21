function SearchBar({
  ticker,
  setTicker,
  addStock,
  loading
}) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-6">

      <div className="flex gap-3">

        <input
          type="text"
          placeholder="Enter ticker (AAPL)"
          value={ticker}
          onChange={(e) =>
            setTicker(e.target.value)
          }
          className="flex-1 border rounded-lg px-4 py-2"
        />

        <button
          onClick={addStock}
          disabled={loading}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading
            ? "Loading..."
            : "Add Stock"}
        </button>

      </div>

    </div>
  );
}

export default SearchBar;