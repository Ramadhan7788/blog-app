import React from "react";
import styles from "./Featured.module.css";
import Image from "next/image";

export default function Featured() {
  return (
    <section className={styles.container} aria-label="Featured Post">
      <h1 className={styles.title}>
        <strong className={styles.bold}>Hey, fulan here!</strong> Discover my
        stories and creative ideas.
      </h1>

      <article className={styles.post}>
        <div className={styles.imgContainer}>
          <Image
            src="/p1.jpeg"
            alt="Ilustrasi artikel utama"
            fill
            className={styles.image}
          />
        </div>

        <div className={styles.textContainer}>
          <h2 className={styles.postTitle}>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
          </h2>
          <p className={styles.postDesc}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat
            fugiat est soluta quidem amet, earum enim tempore, fugit magnam
            dignissimos officiis nobis, officia harum qui distinctio rem
            aperiam. Nihil, optio?
          </p>

          <button className={styles.button}>Read More!</button>
        </div>
      </article>
    </section>
  );
}
