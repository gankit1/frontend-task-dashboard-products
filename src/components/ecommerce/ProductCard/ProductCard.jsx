import React from "react";
import { Link } from "react-router-dom";
import styles from "./ProductCard.module.css";
import Card from "../../common/Card/Card";

const ProductCard = ({ product }) => {
  return (
    <Link to={`/products/${product.id}`} className={styles.productLink}>
      <Card className={styles.productCard} hoverable>
        <div className={styles.imageContainer}>
          <img
            src={product.image}
            alt={product.title}
            className={styles.productImage}
          />
        </div>
        <div className={styles.productInfo}>
          <div className={styles.category}>{product.category}</div>
          <h3 className={styles.productTitle}>{product.title}</h3>
          <div className={styles.productPrice}>${product.price.toFixed(2)}</div>
          <div className={styles.rating}>
            <span className={styles.stars}>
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
            </span>
            <span className={styles.ratingCount}>({product.rating.count})</span>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default ProductCard;
