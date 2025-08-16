import React from "react";
import styles from "./ProductFilters.module.css";

const ProductFilters = ({
  categories,
  selectedCategory,
  onCategoryChange,
  sortOption,
  onSortChange,
}) => {
  return (
    <div className={styles.filtersContainer}>
      <div className={styles.filterGroup}>
        <label htmlFor="category-filter" className={styles.filterLabel}>
          Category:
        </label>
        <select
          id="category-filter"
          className={styles.select}
          value={selectedCategory || ""}
          onChange={(e) => onCategoryChange(e.target.value || null)}
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.filterGroup}>
        <label htmlFor="sort-filter" className={styles.filterLabel}>
          Sort By:
        </label>
        <select
          id="sort-filter"
          className={styles.select}
          value={sortOption}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="default">Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
    </div>
  );
};

export default ProductFilters;
