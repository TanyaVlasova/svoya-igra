"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";

import styles from "./IndexPage.module.css";

import type { FC } from "react";

const IndexPage: FC = () => {
  const router = useRouter();

  const handleClickPage = () => {
    router.push("/start");
  };

  return (
    <div className={styles.page}>
      <Image
        className={styles.background}
        src="/background.jpg"
        width={1920}
        height={1080}
        alt=""
      />
      <div className={styles.container} onClick={handleClickPage}>
        <h1 className={styles.title}>Своя игра 😄</h1>
      </div>
    </div>
  );
};

export default IndexPage;
