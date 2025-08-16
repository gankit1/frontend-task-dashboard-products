import React, { useState, useEffect, useMemo } from "react";
import styles from "./EcommercePage.module.css";
import ProductGrid from "../../components/ecommerce/ProductGrid/ProductGrid";
import ProductFilters from "../../components/ecommerce/ProductFilters/ProductFilters";
import ProductService from "../../services/productService";

const EcommercePage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter and sort states
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [sortOption, setSortOption] = useState("default");

  // Fetch all products and categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [productsData, categoriesData] = await Promise.all([
          ProductService.getProducts(),
          ProductService.getCategories(),
        ]);

        setProducts(productsData);
        setCategories(categoriesData);
        setError(null);
      } catch (err) {
        console.error("Error fetching product data:", err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Apply category filter and sorting
  const filteredAndSortedProducts = useMemo(() => {
    // First filter by category if selected
    let result = selectedCategory
      ? products.filter((product) => product.category === selectedCategory)
      : products;

    // Then sort based on selected option
    switch (sortOption) {
      case "price-asc":
        return [...result].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...result].sort((a, b) => b.price - a.price);
      case "rating":
        return [...result].sort((a, b) => b.rating.rate - a.rating.rate);
      default:
        return result;
    }
  }, [products, selectedCategory, sortOption]);

  // Handler for category change
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  // Handler for sort option change
  const handleSortChange = (sortOption) => {
    setSortOption(sortOption);
  };

  return (
    <div className={styles.ecommercePage}>
      <h1 className={styles.pageTitle}>E-Commerce Product Listing</h1>
      <p className={styles.pageDescription}>
        Browse our collection of products. Filter by category or sort by price.
      </p>

      <ProductFilters
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        sortOption={sortOption}
        onSortChange={handleSortChange}
      />

      <ProductGrid
        products={filteredAndSortedProducts}
        loading={loading}
        error={error}
      />
    </div>
  );
};

export default EcommercePage;
