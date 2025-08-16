# Frontend Coding Assessment

This project is a frontend assessment that demonstrates skills in React, API integration, state management, and UI/UX design. The application includes two main features:

1. **User & Post Dashboard**: Displays users and their posts from JSONPlaceholder API with search functionality.
2. **E-Commerce Product Listing**: Shows products from the Fake Store API with filtering and sorting options.

## Live Demo

[View the Live Demo](https://your-deployment-url.netlify.app)

## Screenshots

### User Dashboard

![User Dashboard](./screenshots/user-dashboard.png)

### User Posts Modal

![User Posts Modal](./screenshots/user-posts-modal.png)

### Product Listing

![Product Listing](./screenshots/product-listing.png)

### Product Detail

![Product Detail](./screenshots/product-detail.png)

## Features

### User Dashboard

- Display users in a responsive card layout
- Search users by name, email, or company
- View posts for each user in a modal
- Fully responsive design

### E-Commerce Product Listing

- Display products in a grid layout
- Filter products by category
- Sort products by price (low to high, high to low) and rating
- View detailed product information on a separate page
- Responsive design for all screen sizes

## Technologies Used

- React.js (Create React App)
- React Router for navigation
- CSS Modules for styling
- JSONPlaceholder API for user & post data
- Fake Store API for product data

## Project Structure

The project follows a modular component-based architecture:

- `/components`: Reusable UI components
  - `/common`: Shared components like Button, Card, Modal, etc.
  - `/users`: Components specific to the User Dashboard
  - `/ecommerce`: Components specific to the E-Commerce feature
- `/pages`: Page-level components
- `/services`: API service modules
- `/utils`: Helper functions and utilities

## Getting Started

### Prerequisites

- Node.js (v14+)
- npm or yarn

### Installation

1. Clone the repository:
