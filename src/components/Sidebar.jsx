"use client";
import {
  HomeIcon,
  BarChart,
  Users,
  FileText,
  Star,
  Settings,
} from "lucide-react";
import styles from "@/styles/HomeStyles";
import { useState, useEffect } from "react";

export default function Sidebar() {
  const [showSideBar, setShowSideBar] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowSideBar(true);
      } else {
        setShowSideBar(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div
      className={`${styles.sideBar} ${
        showSideBar ? styles.sideBarVisible : styles.sideBarHidden
      }`}
    >
      <div className={styles.navSideBar}>
        <h2>Navigation</h2>
        <p>Sticky sidebar - xuất hiện khi cuộn xuống</p>

        <div className={styles.navSideBarTitle1}>
          <HomeIcon size={18} />
          <a href="">Trang chủ</a>
        </div>

        <div className={styles.navSideBarTitle}>
          <BarChart size={18} />
          <a href="">Phân tích</a>
        </div>
        <div className={styles.navSideBarTitle}>
          <Users size={18} />
          <a href="">Người dùng</a>
        </div>
        <div className={styles.navSideBarTitle}>
          <FileText size={18} />
          <a href="">Tài liệu</a>
        </div>
        <div className={styles.navSideBarTitle}>
          <Star size={18} />
          <a href="">Yêu thích</a>
        </div>
        <div className={styles.navSideBarTitle}>
          <Settings size={18} />
          <a href="">Cài đặt</a>
        </div>
        <div className={styles.cardElement1}>
          <div className={styles.navSideBarCard}>
            <h3>Gợi ý nâng cấp</h3>
            <p>Nâng cấp lên Pro để mở khóa tính năng cao cấp</p>
            <div className={styles.navSideBarBtn}>
              <button type="submit">Nâng cấp ngay</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
