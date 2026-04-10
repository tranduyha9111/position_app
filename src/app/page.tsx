"use client";

import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import styles from "@/styles/HomeStyles";

export default function Home() {
  return (
    <div>
      <Header />
      <div className={styles.Layout}>
        <Sidebar />
        <Hero />
      </div>
      <Footer />
    </div>
  );
}
