import React, { useState, useMemo } from "react";
import styles from "./UserList.module.css";
import UserCard from "../UserCard/UserCard";
import SearchBar from "../../common/SearchBar/SearchBar";
import Modal from "../../common/Modal/Modal";
import PostList from "../PostList/PostList";
import Loader from "../../common/Loader/Loader";

const UserList = ({ users, posts, loading, error }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  const filteredUsers = useMemo(() => {
    if (!searchTerm.trim()) return users;

    const lowerCaseSearch = searchTerm.toLowerCase();
    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(lowerCaseSearch) ||
        user.email.toLowerCase().includes(lowerCaseSearch) ||
        user.company.name.toLowerCase().includes(lowerCaseSearch)
    );
  }, [users, searchTerm]);

  const handleUserClick = (user) => {
    setSelectedUser(user);
  };

  const handleCloseModal = () => {
    setSelectedUser(null);
  };

  const getUserPosts = (userId) => {
    return posts.filter((post) => post.userId === userId);
  };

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

  return (
    <div className={styles.userListContainer}>
      <SearchBar
        placeholder="Search users by name, email, or company..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onClear={() => setSearchTerm("")}
      />

      {filteredUsers.length === 0 && (
        <div className={styles.noResults}>
          No users found matching "{searchTerm}"
        </div>
      )}

      <div className={styles.userGrid}>
        {filteredUsers.map((user) => (
          <div key={user.id} className={styles.userItem}>
            <UserCard user={user} onClick={() => handleUserClick(user)} />
          </div>
        ))}
      </div>

      {selectedUser && (
        <Modal
          isOpen={!!selectedUser}
          onClose={handleCloseModal}
          title={`Posts by ${selectedUser.name}`}
          size="large"
        >
          <PostList posts={getUserPosts(selectedUser.id)} />
        </Modal>
      )}
    </div>
  );
};

export default UserList;
