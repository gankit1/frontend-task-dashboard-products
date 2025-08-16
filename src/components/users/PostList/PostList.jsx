import React from "react";
import styles from "./PostList.module.css";
import Card from "../../common/Card/Card";

const PostList = ({ posts }) => {
  if (!posts || posts.length === 0) {
    return (
      <div className={styles.noPosts}>No posts available for this user.</div>
    );
  }

  return (
    <div className={styles.postListContainer}>
      {posts.map((post) => (
        <Card key={post.id} className={styles.postCard}>
          <h3 className={styles.postTitle}>{post.title}</h3>
          <p className={styles.postBody}>{post.body}</p>
        </Card>
      ))}
    </div>
  );
};

export default PostList;
