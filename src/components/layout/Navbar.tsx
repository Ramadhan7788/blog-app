import React from "react";
import styles from "./Navbar.module.css";
import Image from "next/image";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import AuthLinks from "./AuthLinks";

export default function Navbar() {
  return (
    <div className={styles.container}>
      <div className={styles.social}>
        <Image
          src="/sosmed/facebook.png"
          alt="facebook"
          width={24}
          height={24}
        />
        <Image
          src="/sosmed/instagram.png"
          alt="instagram"
          width={24}
          height={24}
        ></Image>
        <Image
          src="/sosmed/tiktok.png"
          alt="tiktok"
          width={24}
          height={24}
        ></Image>
        <Image
          src="/sosmed/youtube.png"
          alt="youtube"
          width={24}
          height={24}
        ></Image>
      </div>
      <div className={styles.logo}>MyBlog</div>
      <div className={styles.links}>
        <ThemeToggle />
        <Link className={styles.link} href="/">
          Home
        </Link>
        <Link className={styles.link} href="contact">
          Contact
        </Link>
        <Link className={styles.link} href="/about">
          About
        </Link>
        <AuthLinks />
      </div>
    </div>
  );
}
