"use client";

import { ChevronDown } from "lucide-react";
import styles from "@/styles/HomeStyles";

export default function Header() {
  return (
    <div className={styles.header}>
      <div className={styles.logo}>
        <h1>PositionDemo</h1>
      </div>
      <div className={styles.nav}>
        <ul>
          <li>
            <div className={styles.navTitle}>
              <a href="#">
                Sản phẩm
                <ChevronDown className={styles.chevron} />
              </a>
            </div>
            <ul className={styles.subNav}>
              <li>
                <a href="#">Dashboard</a>
              </li>
              <li>
                <a href="#">Analytics</a>
              </li>
              <li>
                <a href="#">Reports</a>
              </li>
              <li>
                <a href="#">Team Management</a>
              </li>
            </ul>
          </li>

          <li>
            <div className={styles.navTitle}>
              <a href="#">
                Giải pháp
                <ChevronDown className={styles.chevron} />
              </a>
            </div>
            <ul className={styles.subNav}>
              <li>
                <a href="#">Enterprise</a>
              </li>
              <li>
                <a href="#">Startup</a>
              </li>
              <li>
                <a href="#">Agency</a>
              </li>
              <li>
                <a href="#">Freelancer</a>
              </li>
            </ul>
          </li>

          <li>
            <div className={styles.navTitle}>
              <a href="#">
                Tài nguyên
                <ChevronDown className={styles.chevron} />
              </a>
            </div>
            <ul className={styles.subNav}>
              <li>
                <a href="#">Docs</a>
              </li>
              <li>
                <a href="#">Tutorials</a>
              </li>
              <li>
                <a href="#">Blog</a>
              </li>
              <li>
                <a href="#">Community</a>
              </li>
            </ul>
          </li>
        </ul>
      </div>

      <div className={styles.btn}>
        <button type="submit" className={styles.btn1}>
          Đăng nhập
        </button>
        <button type="submit" className={styles.btn2}>
          Bắt đầu
        </button>
      </div>
    </div>
  );
}
