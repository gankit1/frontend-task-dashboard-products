import React from "react";
import styles from "./Card.module.css";

const Card = ({ children, onClick, className = "", hoverable = false }) => {
  const cardClass = `${styles.card} ${
    hoverable ? styles.hoverable : ""
  } ${className}`;

  return (
    <div className={cardClass} onClick={onClick}>
      {children}
    </div>
  );
};

export default Card;
