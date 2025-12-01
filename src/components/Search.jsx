// Search.jsx
import React from "react";

const Search = ({ handleSearch }) => {
  const onChange = (e) => {
    const value = e.target.value;
    // call parent's handler with raw string
    if (typeof handleSearch === "function") handleSearch(value);
  };

  return (
    <div className="pa2">
      <input
        onChange={onChange}
        placeholder="Filter by tag (e.g. 'organic', 'skin', 'vegan')"
        className="input-reset ba b--black-20 pa2 mb2 db w-100"
      />
    </div>
  );
};

export default Search;
