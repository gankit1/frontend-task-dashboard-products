import React from "react";
import styles from "./ProductGrid.module.css";
import ProductCard from "../ProductCard/ProductCard";
import Loader from "../../common/Loader/Loader";

const ProductGrid = ({ products, loading, error }) => {
  if (loading) {
    return (
      <div className={styles.loaderContainer}>
        <Loader size="large" />
      </div>
    );
  }

  if (error) {
    return <div className={styles.error}>Error: {error.message}</div>;
  }

  if (products.length === 0) {
    return (
      <div className={styles.noProducts}>
        No products found matching your criteria.
      </div>
    );
  }

  return (
    <div className={styles.productGrid}>
      {products.map((product) => (
        <div key={product.id} className={styles.productItem}>
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;
