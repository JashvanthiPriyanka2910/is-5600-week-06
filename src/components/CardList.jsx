// CardList.jsx
import React, { useState, useEffect, useMemo } from "react";
import Card from "./Card";
import Button from "./Button";
import Search from "./Search";

const LIMIT = 10;

const CardList = ({ data = [] }) => {
  // original data is passed in via props (productData)
  // keep a filtered list separate so we can restore original easily
  const [filteredData, setFilteredData] = useState(data);
  const [offset, setOffset] = useState(0);
  const [products, setProducts] = useState(() => data.slice(0, LIMIT));

  // keep length in a memo to avoid recalculating repeatedly
  const total = useMemo(() => filteredData.length, [filteredData]);

  // when filteredData or offset changes, update displayed products
  useEffect(() => {
    // clamp offset so it's never out of bounds after filtering
    const maxOffset = Math.max(0, Math.ceil(total / LIMIT) * LIMIT - LIMIT);
    const safeOffset = Math.min(Math.max(0, offset), maxOffset);
    if (safeOffset !== offset) {
      setOffset(safeOffset);
      return; // next effect run will update products with clamped offset
    }
    setProducts(filteredData.slice(safeOffset, safeOffset + LIMIT));
  }, [filteredData, offset, total]);

  // single handler for pagination: pass delta = -1 for previous, +1 for next
  const handlePage = (delta) => {
    setOffset((prev) => {
      const newOffset = prev + delta * LIMIT;
      // clamp newOffset between 0 and the last page offset
      const lastPageOffset = Math.max(0, Math.floor((total - 1) / LIMIT) * LIMIT);
      return Math.min(Math.max(0, newOffset), lastPageOffset);
    });
  };

  // filterTags: receives a search string and filters products by tags
  const filterTags = (searchString) => {
    const term = (searchString || "").trim().toLowerCase();
    if (!term) {
      // restore original dataset
      setFilteredData(data);
      setOffset(0);
      return;
    }

    const filtered = data.filter((product) => {
      // product.tags is assumed to be an array of strings
      if (!product.tags || !Array.isArray(product.tags)) return false;
      return product.tags.some((tag) => tag.toLowerCase().includes(term));
    });

    setFilteredData(filtered);
    setOffset(0); // show first page of filtered results
  };

  // helper booleans for button state
  const atStart = offset === 0;
  const atEnd = offset + LIMIT >= total;

  return (
    <div className="cf pa2">
      {/* Search above cards */}
      <div className="mb3">
        <Search handleSearch={filterTags} />
      </div>

      {/* Cards grid */}
      <div className="mt2 mb2">
        {products.length === 0 ? (
          <p className="tc">No products found.</p>
        ) : (
          products.map((product) => <Card key={product.id} {...product} />)
        )}
      </div>

      {/* Pagination Buttons */}
      <div className="flex items-center justify-center pa4">
        <Button text="Previous" handleClick={() => handlePage(-1)} disabled={atStart} />
        <div className="ph3">{/* spacing */}</div>
        <Button text="Next" handleClick={() => handlePage(1)} disabled={atEnd} />
      </div>

      {/* Optional: pagination info */}
      <div className="tc pb3">
        <small>
          Showing {Math.min(total, offset + 1)} - {Math.min(total, offset + LIMIT)} of {total}
        </small>
      </div>
    </div>
  );
};

export default CardList;
