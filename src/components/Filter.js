import React from "react";

const Filter = ({
  filterTitle,
  filterRating,
  onTitleChange,
  onRatingChange,
}) => {
  const handleReset = () => {
    onTitleChange("");
    onRatingChange(0);
  };

  return (
    <div className="filter-container">
      <h3 className="filter-title">🔍 Filter Movies</h3>
      <div className="filter-controls">
        <div className="filter-group">
          <label htmlFor="title-filter">Search by Title</label>
          <input
            id="title-filter"
            type="text"
            placeholder="Enter movie title..."
            value={filterTitle}
            onChange={(e) => onTitleChange(e.target.value)}
            className="filter-input"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="rating-filter">
            Minimum Rating:{" "}
            <strong style={{ color: "#e50914" }}>{filterRating}</strong>
          </label>
          <input
            id="rating-filter"
            type="range"
            min="0"
            max="10"
            step="0.5"
            value={filterRating}
            onChange={(e) => onRatingChange(parseFloat(e.target.value))}
            className="filter-range"
          />
          <div className="range-labels">
            <span>0</span>
            <span>5</span>
            <span>10</span>
          </div>
        </div>

        <button className="reset-btn" onClick={handleReset}>
          ↺ Reset Filters
        </button>
      </div>
    </div>
  );
};

export default Filter;
