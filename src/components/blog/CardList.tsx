import React from "react";
import styles from "./CardList.module.css";
import Pagination from "./Pagination";

export default function CardList() {
  return (
    <div className={styles.container}>
      CardList
      <Pagination />
    </div>
  );
}
