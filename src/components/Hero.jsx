"use client";
import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { HiOutlineInformationCircle } from "react-icons/hi";
import styles from "@/styles/HomeStyles";
import { Alert, Snackbar } from "@mui/material";
// import Snackbar, { SnackbarOrigin } from "@mui/material/Snackbar";

export default function Hero() {
  const [showInfo, setShowInfo] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [showError, setShowError] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (showInfo) setTimeout(() => setShowInfo(false), 3000);
    if (showWarning) setTimeout(() => setShowWarning(false), 3000);
    if (showError) setTimeout(() => setShowError(false), 3000);
  });
  //
  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [showModal]);
  return (
    <div className={styles.hero}>
      <div className={styles.section}>
        <div className={styles.subTitle}>
          <p>CSS Positioning Demo</p>
        </div>
        <div className={styles.title}>
          <h1>Master CSS Positioning</h1>
        </div>
        <div className={styles.description}>
          <p>
            Khám phá và thực hành tất cả các kiểu định vị CSS: Static, Relative,
            Absolute, Fixed, và Sticky
          </p>
        </div>
        <div className={styles.buttons}>
          <button
            className={styles.primaryBtn}
            onClick={() => setShowModal(true)}
          >
            Mở Modal (Fixed)
          </button>
          <button className={styles.lightBtn} onClick={() => setShowInfo(true)}>
            Thông báo trên trái
          </button>
          <button
            className={styles.lightBtn}
            onClick={() => setShowWarning(true)}
          >
            Cảnh báo dưới phải
          </button>
          <button
            className={styles.lightBtn}
            onClick={() => setShowError(true)}
          >
            Lỗi dưới trái
          </button>
          <Snackbar
            open={showInfo}
            onClose={() => setShowInfo(false)}
            anchorOrigin={{ vertical: "top", horizontal: "left" }}
            autoHideDuration={3000}
          >
            <Alert severity="success" sx={{ width: "100%" }}>
              Thông báo ở góc trên trái!
            </Alert>
          </Snackbar>
          <Snackbar
            open={showWarning}
            onClose={() => setShowWarning(false)}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            autoHideDuration={3000}
          >
            <Alert severity="warning" sx={{ width: "100%" }}>
              Cảnh báo ở góc dưới phải!
            </Alert>
          </Snackbar>
          <Snackbar
            open={showError}
            onClose={() => setShowError(false)}
            anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
            autoHideDuration={3000}
          >
            <Alert severity="error" sx={{ width: "100%" }}>
              lỗi ở góc dưới trái!
            </Alert>
          </Snackbar>
          {showModal && (
            <div className={styles.primaryBtnCard}>
              <div className={styles.primaryBtnContent}>
                <div className={styles.primaryBtnContent1}>
                  <h2 className={styles.primaryBtnTitle}>
                    Modal Demo với Fixed Positioning
                  </h2>
                  <button
                    className={styles.close}
                    onClick={() => setShowModal(false)}
                  >
                    <X size={20} />
                  </button>
                </div>
                <p className={styles.primaryBtnDescription}>
                  Modal này sử dụng
                  <span className={styles.description1}> position: fixed </span>
                  để hiện thị overlay che toàn bộ viewport
                </p>

                <p className={styles.primaryBtnDescription}>
                  Backdrop cũng sử dụng fixed positioning với
                  <span className={styles.description1}> inset: 0 </span> để
                  cover toàn màn hình
                </p>
                <div className={styles.primaryBtnDescription1}>
                  <p>
                    💡Khi modal mở, body scroll bị disable và modal luôn ở giữa
                    màn hình bất kể vị trí cuộn
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className={styles.section1}>
        <div className={styles.title1}>
          <h2>Các tính năng chính</h2>
        </div>
        <div className={styles.buttons}>
          <div className={styles.card}>
            <div className={styles.icon}>✨</div>
            <h3>Fixed Navbar</h3>
            <p>Navbar cố định với dropdown menu absolute</p>
          </div>
          <div className={styles.card}>
            <div className={styles.icon}>⚡</div>
            <h3>Sticky Sidebar</h3>
            <p>Sidebar dính xuất hiện khi cuộn</p>
          </div>
          <div className={styles.card}>
            <div className={styles.icon}>🛡️</div>
            <h3>Absolute Tooltips</h3>
            <p>Tooltips động với positioning chính xác</p>
          </div>
          <div className={styles.card}>
            <div className={styles.icon}>🚀</div>
            <h3>Fixed Modal</h3>
            <p>Modal overlay với fixed positioning</p>
          </div>
        </div>
      </div>
      <div className={styles.section2}>
        <div className={styles.title2}>
          <h2>Static Positioning</h2>
        </div>
        <div className={styles.card1}>
          <div className={styles.cardElement}>
            <p>Element 2 - Static (mặc định)</p>
          </div>
          <div className={styles.cardElement}>
            <p>Element 2 - Static (mặc định)</p>
          </div>
          <div className={styles.cardElement}>
            <p>Element 2 - Static (mặc định)</p>
          </div>
          <p className={styles.description2}>
            Các phần tử static hiển thị theo thứ tự bình thường trong document
            flow
          </p>
        </div>
      </div>
      <div className={styles.section3}>
        <div className={styles.title2}>
          <h2>Relative + Absolute Positioning</h2>
        </div>
        <div className={styles.card1}>
          <div className={styles.cardElement1}>
            <div className={styles.subTitle1}>
              <h3>Container (Relative)</h3>
            </div>
            <div className={styles.description3}>
              <p>Đây là container cha với position: relative</p>
            </div>
            <div className={styles.badge}>Absolute Badge</div>
            <div className={styles.cardBig}>
              <div className={styles.cardBig1}>
                <h3>Card 1</h3>
                <p>z-index: 10</p>
              </div>
              <div className={styles.cardBig2}>
                <h3>Card 2</h3>
                <p>z-index: 20</p>
              </div>
              <div className={styles.cardBig3}>
                <h3>Card 3</h3>
                <p>z-index 30</p>
              </div>
            </div>
            <div className={styles.btnTooltip}>
              <div className={styles.tooltipT}>
                <HiOutlineInformationCircle size={28} />
              </div>
              <div className={styles.tooltipT}>
                <HiOutlineInformationCircle size={28} />
              </div>
              <div className={styles.tooltipT}>
                <HiOutlineInformationCircle size={28} />
              </div>
              <div className={styles.tooltipT}>
                <HiOutlineInformationCircle size={28} />
              </div>
            </div>
          </div>
          <div className={styles.description2}>
            <p>
              Hover vào các cards để thấy z-index, hover vào icons để thấy
              tooltips với absolute positioning
            </p>
          </div>
        </div>
      </div>
      <div className={styles.section4}>
        <div className={styles.title2}>
          <h2>Complex Layout with Positioning</h2>
        </div>
        <div className={styles.cardContainerGrid}>
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <div key={num} className={styles.cardContainer}>
              <div className={styles.cardBadge}>{num}</div>
              <h3>Feature {num}</h3>
              <p>
                Card với relative parent và absolute children để tạo hiệu ứng
                phức tạp
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.section5}>
        <div className={styles.card1}>
          <div className={styles.title2}>
            <h2>Hướng dẫn sử dụng</h2>
          </div>
          <div className={styles.description4}>
            <span className={styles.cardBadge1}>1</span>
            <p>
              <b>Navbar Fixed: </b>Cuộn trang và navbar sẽ luôn ở trên cùng.
              Hover vào menu để thấy dropdown với absolute positioning.
            </p>
          </div>
          <div className={styles.description4}>
            <span className={styles.cardBadge1}>2</span>
            <p>
              <b>Sidebar Sticky: </b>Cuộn xuống 300px để thấy sidebar xuất hiện
              bên trái với sticky positioning.
            </p>
          </div>
          <div className={styles.description4}>
            <span className={styles.cardBadge1}>3</span>
            <p>
              <b>Notifications Absolute: </b>Click các nút để hiển thị thông báo
              ở các vị trí khác nhau với absolute positioning.
            </p>
          </div>
          <div className={styles.description4}>
            <span className={styles.cardBadge1}>4</span>
            <p>
              <b>Modal Fixed: </b>Click "Mở Modal" để thấy popup overlay với
              fixed positioning che toàn bộ viewport.
            </p>
          </div>
          <div className={styles.description4}>
            <span className={styles.cardBadge1}>5</span>
            <p>
              <b>Dark Mode Toggle: </b>Nút tròn ở góc dưới phải (fixed) để
              chuyển đổi chế độ sáng/tối.
            </p>
          </div>
          <div className={styles.description4}>
            <span className={styles.cardBadge1}>6</span>
            <p>
              <b>Footer Sticky: </b>Cuộn đến cuối trang để thấy footer với
              sticky positioning.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
