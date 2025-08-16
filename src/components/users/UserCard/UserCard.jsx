import React from "react";
import styles from "./UserCard.module.css";
import Card from "../../common/Card/Card";

const UserCard = ({ user, onClick }) => {
  return (
    <Card className={styles.userCard} onClick={onClick} hoverable>
      <div className={styles.avatar}>{user.name.charAt(0)}</div>
      <div className={styles.userInfo}>
        <h3 className={styles.userName}>{user.name}</h3>
        <p className={styles.userDetail}>
          <span className={styles.label}>Email:</span> {user.email}
        </p>
        <p className={styles.userDetail}>
          <span className={styles.label}>Company:</span> {user.company.name}
        </p>
        <p className={styles.userDetail}>
          <span className={styles.label}>Website:</span> {user.website}
        </p>
      </div>
      <div className={styles.viewPosts}>
        <span className={styles.viewText}>View Posts</span>
        <span className={styles.arrow}>→</span>
      </div>
    </Card>
  );
};

export default UserCard;
