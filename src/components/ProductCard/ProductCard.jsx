import styles from "./ProductCard.module.css";
import products from "../../../public/data/Product";
import Image from "next/image";

export default function ProductCard({ product }) {
  return (
    <div className={styles.productCard} >
      <div className={styles.productImage}>
        <Image
          src={product.image}
          alt={product.title}
          width={300}
          height={200}
          style={{ objectFit: "cover", borderRadius: "4px" }}
        />
      </div>
      <div className={styles.productTitle}>{product.title}</div>
      <div className={styles.producPrice}>{product.price}</div>
      <div className={styles.productDescription}>{product.description}</div>
      <div className={styles.productRating}>
        <span className="stars">{renderStars(product.rating.stars)}</span>
        <span>({product.rating.count}) - {product.rating.reviews} avaliações</span>
      </div>
    </div>
  );
}
