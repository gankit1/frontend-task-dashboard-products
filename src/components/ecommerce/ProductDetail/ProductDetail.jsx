import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./ProductDetail.module.css";
import Button from "../../common/Button/Button";
import Loader from "../../common/Loader/Loader";

const ProductDetail = ({ product, loading, error }) => {
  const navigate = useNavigate();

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

  if (!product) {
    return <div className={styles.error}>Product not found</div>;
  }

  return (
    <div className={styles.productDetail}>
      <Button
        variant="secondary"
        size="small"
        onClick={() => navigate("/products")}
        className={styles.backButton}
      >
        ← Back to Products
      </Button>

      <div className={styles.productContent}>
        <div className={styles.productImageContainer}>
          <img
            src={product.image}
            alt={product.title}
            className={styles.productImage}
          />
        </div>

        <div className={styles.productInfo}>
          <div className={styles.category}>{product.category}</div>
          <h1 className={styles.productTitle}>{product.title}</h1>

          <div className={styles.rating}>
            <div className={styles.stars}>
              {Array(5)
                .fill()
                .map((_, i) => (
                  <span
                    key={i}
                    className={
                      i < Math.round(product.rating.rate)
                        ? styles.starFilled
                        : styles.star
                    }
                  >
                    ★
                  </span>
                ))}
            </div>
            <span className={styles.ratingText}>
              {product.rating.rate} ({product.rating.count} reviews)
            </span>
          </div>

          <p className={styles.productDescription}>{product.description}</p>

          <div className={styles.productPrice}>${product.price.toFixed(2)}</div>

          <div className={styles.actions}>
            <Button variant="primary" size="large">
              Add to Cart
            </Button>
            <Button variant="secondary" size="large">
              Save for Later
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
