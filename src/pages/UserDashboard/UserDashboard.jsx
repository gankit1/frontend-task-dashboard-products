import React, { useState, useEffect } from "react";
import styles from "./UserDashboard.module.css";
import UserList from "../../components/users/UserList/UserList";
import UserService from "../../services/userService";

const UserDashboard = () => {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [usersData, postsData] = await Promise.all([
          UserService.getUsers(),
          UserService.getAllPosts(),
        ]);

        setUsers(usersData);
        setPosts(postsData);
        setError(null);
      } catch (err) {
        console.error("Error fetching user dashboard data:", err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className={styles.dashboard}>
      <h1 className={styles.dashboardTitle}>User & Post Dashboard</h1>
      <p className={styles.dashboardDescription}>
        Browse through users and click on any user to view their posts.
      </p>

      <UserList users={users} posts={posts} loading={loading} error={error} />
    </div>
  );
};

export default UserDashboard;
