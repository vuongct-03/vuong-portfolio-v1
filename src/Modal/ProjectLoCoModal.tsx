import { Modal } from "react-bootstrap";
import { CheckCircle2, Layers3 } from "lucide-react";

import "./ProjectLoCoModal.css";

const content = {
  vi: {
    subtitle: "Hệ thống quản lý và đặt booth trực tuyến",
    closeLabel: "Đóng",
    overviewHeading: "Tổng quan dự án",
    overview: [
      "Phát triển hệ thống quản lý và đặt booth trực tuyến cho LÔCÔ Art Market, hỗ trợ ban tổ chức quản lý sơ đồ gian hàng, thông tin vendor và quy trình đăng ký tham gia sự kiện.",
      "Hệ thống số hóa quy trình lựa chọn gian hàng, kiểm tra điều kiện đăng ký và xử lý các yêu cầu đặt chỗ đồng thời, đảm bảo tính chính xác và nhất quán của dữ liệu.",
      "Xây dựng công cụ quản lý và tùy chỉnh sơ đồ gian hàng linh hoạt, cho phép LÔCÔ thiết kế bố cục, cấu hình vị trí, kích thước và giá booth phù hợp với quy mô và đặc điểm của từng sự kiện.",
    ],
    featuresHeading: "Chức năng chính",
    features: [
      "Thiết kế và quản lý sơ đồ booth dạng lưới, cấu hình vị trí, kích thước, giá và trạng thái của từng gian hàng.",
      "Quản lý mã và màu sắc gian hàng theo zone.",
      "Cho phép vendor lựa chọn vị trí gian hàng trực tiếp trên sơ đồ, kiểm tra điều kiện và xác nhận đặt booth.",
      "Kiểm tra số điện thoại, loại booth, mức giá đã đăng ký và chi phí phát sinh trước khi đặt chỗ.",
      "Áp dụng Database Transaction và Atomic Update để ngăn chặn tình trạng nhiều vendor đặt trùng một gian hàng.",
      "Theo dõi trạng thái gian hàng, thống kê số lượng booth đã đặt, doanh thu và các khoản thanh toán bổ sung.",
      "Thiết lập thời gian mở và đóng đăng ký, kiểm soát quyền truy cập và hiển thị thông báo theo trạng thái sự kiện.",
    ],
  },
  en: {
    subtitle: "Online booth booking and management system",
    closeLabel: "Close",
    overviewHeading: "Project Overview",
    overview: [
      "Developed an online booth booking and management system for LÔCÔ Art Market, helping organizers manage floor plans, vendor information, and event registration.",
      "The system digitizes booth selection, verifies booking eligibility, and handles concurrent booking requests to keep records accurate and consistent.",
      "A flexible floor plan editor lets LÔCÔ customize the layout, booth locations, sizes, and prices to suit each event.",
    ],
    featuresHeading: "Key Features",
    features: [
      "Design and manage grid-based floor plans and configure each booth’s location, size, price, and status.",
      "Manage booth codes and colors by zone.",
      "Let vendors select a booth directly on the floor plan and confirm their booking after an eligibility check.",
      "Verify phone numbers, registered booth types and prices, and any additional charges before booking.",
      "Use database transactions and atomic updates to prevent double bookings.",
      "Track booth status, the number of booked booths, revenue, and additional payments.",
      "Set registration opening and closing times, control access, and display notices based on event status.",
    ],
  },
};

interface Props {
  show: boolean;
  onHide: () => void;
  language: keyof typeof content;
}

export default function ProjectDetailModal({
  show,
  onHide,
  language,
}: Props) {
  const text = content[language];

  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      size="xl"
      scrollable
      className="project-detail-modal"
      aria-labelledby="project-loco-modal-title"
    >
      <Modal.Header closeButton closeLabel={text.closeLabel}>
        <div className="project-modal-heading">
          <Modal.Title id="project-loco-modal-title">
            OHQUAO &amp; LÔCÔ Art Market
          </Modal.Title>
          <p>{text.subtitle}</p>
        </div>
      </Modal.Header>

      <Modal.Body>
        <div className="project-modal-section">
          <h3>
            <Layers3 size={19} aria-hidden="true" />
            {text.overviewHeading}
          </h3>

          {text.overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="project-modal-section">
          <h3>
            <CheckCircle2 size={19} aria-hidden="true" />
            {text.featuresHeading}
          </h3>

          <ul className="project-detail-list">
            {text.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
      </Modal.Body>
    </Modal>
  );
}