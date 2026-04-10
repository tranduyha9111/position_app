"use client";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";
import styles from "@/styles/HomeStyles";

export default function Footer() {
  return (
    <>
      <div className={styles.footer}>
        <div className={styles.footer1}>
          <h2>PositionDemo</h2>
          <p>Nền tảng hiện đại để demo các position CSS</p>
        </div>
        <div className={styles.footer2}>
          <h3>Sản Phẩm</h3>

          <ul>
            <li>
              <a href="">Tính năng</a>
            </li>
            <li>
              <a href="">Giá cả</a>
            </li>
            <li>
              <a href="">Demo</a>
            </li>
            <li>
              <a href="">Đánh giá</a>
            </li>
          </ul>
        </div>

        <div className={styles.footer2}>
          <h3>Công ty</h3>
          <ul>
            <li>
              <a href="">Về chúng tôi</a>
            </li>
            <li>
              <a href="">Nghề nghiệp</a>
            </li>
            <li>
              <a href="">Blog</a>
            </li>
            <li>
              <a href="">Liên hệ</a>
            </li>
          </ul>
        </div>
        <div className={styles.footer2}>
          <h3>Tài nguyên</h3>
          <ul>
            <li>
              <a href="">Tài liệu</a>
            </li>
            <li>
              <a href="">Hướng dẫn</a>
            </li>
            <li>
              <a href="">API</a>
            </li>
            <li>
              <a href="">Hỗ trợ</a>
            </li>
          </ul>
        </div>
        <div className={styles.footer2}>
          <h3>Pháp lý</h3>
          <ul>
            <li>
              <a href="">Quyền riêng tư</a>
            </li>
            <li>
              <a href="">Điều khoản</a>
            </li>
            <li>
              <a href="">Cookie</a>
            </li>
            <li>
              <a href="">Bản quyền</a>
            </li>
          </ul>
        </div>
      </div>
      <div className={styles.footer3}>
        <p>
          © 2025 PositionDemo. Tất cả quyền được bảo lưu <b>By: Trần Duy Hà</b>
        </p>
        <div className={styles.footer4}>
          <a href="">
            <FaFacebookF />
          </a>
          <a href="">
            <FaTwitter />
          </a>
          <a href="">
            <FaInstagram />
          </a>
          <a href="">
            <FaLinkedinIn />
          </a>
          <a href="">
            <FaGithub />
          </a>
        </div>
      </div>
    </>
  );
}
