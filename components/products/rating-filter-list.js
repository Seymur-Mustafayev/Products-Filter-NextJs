import { IoStar } from "react-icons/io5";

export default function RatingFilterList({ handleRatingFilter, selectedRating }) {

  const ratingOptions = [4.5, 4, 3.5];

  return (
    <>
      {ratingOptions.map((rating) => {
        const isActive = selectedRating === rating;

        return (
          <button
            key={rating}
            onClick={() => handleRatingFilter(rating)}
            className={`
              px-3 py-1 rounded-full text-sm font-medium transition duration-200 flex items-center
              ${isActive
                ? "bg-cyan-600 text-white shadow-md hover:bg-cyan-700" 
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"        
              }
            `}
          >
            <IoStar className={`w-4 h-4 mr-1 ${isActive ? "text-white" : "text-yellow-400"}`} /> {rating}+
          </button>
        );
      })}
    </>
  );
}