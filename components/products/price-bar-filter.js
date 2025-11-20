export default function PriceBarFilter({ barValue, handleBarChange }) {
  
    return (
      <>
        <h3 className="text-lg font-semibold text-gray-700 mb-1">
          Maksimum Qiymət:
        </h3>
        <span className="text-cyan-600 font-bold mb-3">${barValue}.00</span>
        <input
          type="range"
          min="0"
          max="3999"
          step="10"
          onChange={handleBarChange}
          value={barValue}
          className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-cyan-600 transition-all duration-200"
        />
        <div className="flex justify-between text-sm text-gray-500 mt-2">
          <span>$0</span>
          <span>$3999.00</span>
        </div>
      </>
    );
  }