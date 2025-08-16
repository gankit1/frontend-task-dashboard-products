import React from "react";
import styles from "./SearchBar.module.css";

const SearchBar = ({ placeholder, value, onChange, onClear }) => {
  return (
    <div className={styles.searchContainer}>
      <input
        type="text"
        className={styles.searchInput}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
      {value && (
        <button
          className={styles.clearButton}
          onClick={onClear}
          aria-label="Clear search"
        >
          &times;
        </button>
      )}
    </div>
  );
};

export default SearchBar;
