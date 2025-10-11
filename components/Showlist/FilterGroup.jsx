import React from "react";

const FilterGroup = ({ minRating, onRatingClick, ratings }) => {
  return (
    <div>
      <ul className="show_filter">
        {ratings.map((rate) => (
          <li
            key={rate}
            className={
              minRating === rate
                ? "show_filter_item active"
                : "show_filter_item"
            }
            onClick={() => onRatingClick(rate)}
            role="button"
            tabIndex={0}
            aria-label={`Filter shows rated ${rate} and up`}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                onRatingClick(rate);
              }
            }}
          >
            {rate}+
          </li>
        ))}
      </ul>
      {minRating !== 0 && (
        <button
          className="clear_filter"
          onClick={() => onRatingClick(0)}
          aria-label="Clear rating filter"
        >
          Clear Filter
        </button>
      )}
    </div>
  );
};

export default FilterGroup;
