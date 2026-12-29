import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";
import Featured from "@/components/blog/Featured";
import CategoryList from "@/components/blog/CategoryList";
import CardList from "@/components/blog/CardList";
import Menu from "@/components/menu/Menu";

export default function Home() {
  return (
    <>
      <div className={styles.conatiner}>
        <Featured />
        <CategoryList />
        <div className={styles.content}>
          <CardList />
          <Menu />
        </div>
      </div>
    </>
  );
}
