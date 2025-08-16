import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import styles from "./ProductDetailPage.module.css";
import ProductDetail from "../../components/ecommerce/ProductDetail/ProductDetail";
import ProductService from "../../services/productService";

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const productData = await ProductService.getProductById(id);
        setProduct(productData);
        setError(null);
      } catch (err) {
        console.error(`Error fetching product with ID ${id}:`, err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  return (
    <div className={styles.productDetailPage}>
      <ProductDetail product={product} loading={loading} error={error} />
    </div>
  );
};

export default ProductDetailPage;
