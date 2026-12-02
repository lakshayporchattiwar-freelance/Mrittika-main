"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart } from "lucide-react";
import { getWishlist, removeFromWishlist } from "@/lib/wishlist";
import { useCart } from "@/context/CartContext";
import styles from "./wishlist.module.css";

type WishlistProduct = {
  id: string
  name: string
  slug: string
  price: number
  mrp?: number
  shortDescription: string
  image: string
  images: string[]
}

export default function WishlistPage() {
  const { addItem } = useCart();
  const [slugs, setSlugs] = useState<string[]>([]);
  const [wishlisted, setWishlisted] = useState<WishlistProduct[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setSlugs(getWishlist());
    setMounted(true);
    const sync = () => setSlugs(getWishlist());
    window.addEventListener("wishlist-updated", sync);
    return () => window.removeEventListener("wishlist-updated", sync);
  }, []);

  useEffect(() => {
    if (slugs.length === 0) {
      setWishlisted([]);
      return;
    }
    fetch(`/api/products/search?slugs=${slugs.join(",")}`)
      .then((res) => res.json())
      .then((data) => setWishlisted(data.products || []))
      .catch(() => setWishlisted([]));
  }, [slugs]);

  const handleRemove = (slug: string) => {
    removeFromWishlist(slug);
    setSlugs(getWishlist());
  };

  return (
    <section className={`section ${styles.wishlist}`}>
      <div className="container">
        <h1>Your Wishlist</h1>

        {!mounted || wishlisted.length === 0 ? (
          <div className={styles.empty}>
            <Heart size={48} className={styles.emptyHeart} />
            <p>{mounted ? "Your wishlist is empty" : "Loading your wishlist…"}</p>
            <Link href="/shop" className="btn btn-primary btn-lg">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className={styles.grid}>
            {wishlisted.map((product) => (
              <div key={product.id} className={styles.card}>
                <div className={styles.imageWrap}>
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className={styles.image}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <button
                    className={styles.removeBtn}
                    onClick={() => handleRemove(product.slug)}
                    aria-label="Remove from wishlist"
                  >
                    <Heart size={18} fill="#c1622b" stroke="#c1622b" strokeWidth={2} />
                  </button>
                </div>
                <div className={styles.body}>
                  <h3>{product.name}</h3>
                  <p className="text-muted">{product.shortDescription}</p>
                  <span className={styles.price}>₹{product.price}</span>
                  {product.mrp && product.mrp > product.price && (
                    <span className={styles.mrp}>₹{product.mrp}</span>
                  )}
                  <div className={styles.actions}>
                    <button
                      className={styles.btnCart}
                      onClick={() =>
                        addItem({
                          id: product.id,
                          lineId: product.id,
                          name: product.name,
                          slug: product.slug,
                          price: product.price,
                          mrp: product.mrp,
                          qty: 1,
                          image: product.image,
                        })
                      }
                    >
                      Add to Cart
                    </button>
                    <Link href={`/product/${product.slug}`} className={styles.btnBuy}>
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
