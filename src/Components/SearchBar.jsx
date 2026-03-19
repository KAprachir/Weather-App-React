import React, { useState } from "react";
import { Search } from "lucide-react";

const SearchBar = ({ onSearch }) => {
  const [city, setCity] = useState("");

  return (
    <div className="flex justify-center mt-8 px-4">
      <div className="flex items-center bg-white/20 backdrop-blur-md rounded-full shadow-lg overflow-hidden w-full max-w-md">
        {/* Icon + Input */}
        <div className="flex items-center px-4 w-full">
          <Search className="text-white mr-2" size={20} />

          <input
            type="text"
            placeholder="Search city..."
            className="bg-base-100 dark:bg-base-200 placeholder-base-content/70 text-base-content px-4 py-2 rounded-l-full w-full"
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                onSearch(city);
              }
            }}
          />
        </div>

        {/* Button */}
        <button
          className="btn btn-primary rounded-r-full"
          onClick={() => onSearch(city)}
        >
          Search
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
