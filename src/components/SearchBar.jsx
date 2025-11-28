import React, { useState } from "react";

function SearchBar({ defaultCity, onSearch }) {
  const [input, setInput] = useState(defaultCity || "");

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    onSearch(trimmed);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        className="search-input"
        type="text"
        value={input}
        placeholder="Enter city name..."
        onChange={(event) => setInput(event.target.value)}
      />
      <button type="submit" className="search-button">
        Search
      </button>
    </form>
  );
}

export default SearchBar;
