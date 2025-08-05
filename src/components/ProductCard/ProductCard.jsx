import styles from "./ProductCard.module.css";
import Image from "next/image";
import { productsData } from '../data/products.js';

export default function ProductCard({ produto }) {
  return (
    <div className={styles.products}>
      <div className={styles.productCard} data-category="smartphones">
        <div className={styles.productImage}>
          
        </div>
        <div className={styles.productTitle}>teste</div>
        <div className={styles.producPrice}>teste</div>
        <div className={styles.productDescription}>teste</div>
        <div className={styles.productRating}>
          <span class="stars">⭐⭐⭐⭐⭐</span>
          <span>(4.8) - 1.234 avaliações</span>
        </div>
      </div>
    </div>
  );
};