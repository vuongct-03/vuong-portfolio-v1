import { Modal } from "react-bootstrap";
import { CheckCircle2, Layers3, Network } from "lucide-react";

import "./ProjectLoCoModal.css";

const content = {
  vi: {
    subtitle: "Hệ thống thương mại điện tử nội thất theo kiến trúc microservices",
    closeLabel: "Đóng",
    overviewHeading: "Tổng quan dự án",
    overview: [
      "Nghiên cứu và phát triển nền tảng thương mại điện tử nội thất theo kiến trúc microservices, hướng đến khả năng mở rộng, dễ bảo trì và quản lý độc lập các chức năng nghiệp vụ.",
      "Nền tảng kết nối người mua và nhà bán hàng, đồng thời tích hợp thanh toán, vận chuyển và gợi ý sản phẩm để hỗ trợ quá trình mua sắm trực tuyến.",
    ],
    featuresHeading: "Chức năng chính",
    features: [
      "Quản lý sản phẩm, danh mục, tồn kho và thông tin nhà bán hàng.",
      "Hỗ trợ giỏ hàng, đặt hàng, đánh giá sản phẩm, quản lý và theo dõi đơn hàng.",
      "Tích hợp thanh toán trực tuyến qua VNPay và vận chuyển qua GHN.",
      "Xác thực và phân quyền theo vai trò để kiểm soát quyền sử dụng các chức năng.",
      "Quản lý chương trình khuyến mãi và hỗ trợ hoạt động bán hàng.",
      "Gợi ý sản phẩm dựa trên mức độ tương đồng và hành vi tương tác của người dùng.",
      "Cung cấp giao diện quản trị và quản lý phù hợp với từng vai trò.",
    ],
    architectureHeading: "Kiến trúc và giải pháp kỹ thuật",
    architecture: [
      "Phân tách các chức năng nghiệp vụ thành những dịch vụ độc lập theo kiến trúc microservices.",
      "Sử dụng Spring Cloud Gateway để định tuyến, Eureka để khám phá dịch vụ và OpenFeign để giao tiếp giữa các dịch vụ.",
      "Sử dụng Apache Kafka để trao đổi sự kiện bất đồng bộ giữa các dịch vụ.",
      "Kết hợp MySQL và MongoDB để lưu trữ dữ liệu theo đặc điểm của từng dịch vụ.",
      "Áp dụng Spring Security, JWT và RBAC để xác thực, phân quyền và bảo vệ tài nguyên hệ thống.",
      "Sử dụng độ tương đồng cosine (Cosine Similarity) trong chức năng gợi ý sản phẩm.",
    ],
  },
  en: {
    subtitle: "Microservices-based furniture e-commerce platform",
    closeLabel: "Close",
    overviewHeading: "Project Overview",
    overview: [
      "Researched and developed a furniture e-commerce platform using a microservices architecture to support scalability, simplify maintenance, and allow business capabilities to be managed independently.",
      "The platform connects buyers and sellers and integrates payments, shipping, and product recommendations to support online shopping.",
    ],
    featuresHeading: "Key Features",
    features: [
      "Manage products, categories, inventory, and seller information.",
      "Support shopping carts, checkout, product reviews, order management, and order tracking.",
      "Integrate online payments through VNPay and shipping through GHN.",
      "Authenticate users and control access to features based on their roles.",
      "Manage promotions and support sales operations.",
      "Recommend products based on similarity and user interactions.",
      "Provide administration and management interfaces tailored to each role.",
    ],
    architectureHeading: "Architecture and Technical Design",
    architecture: [
      "Organize business capabilities into independent microservices.",
      "Use Spring Cloud Gateway for routing, Eureka for service discovery, and OpenFeign for communication between services.",
      "Use Apache Kafka for asynchronous event exchange between services.",
      "Use MySQL and MongoDB according to each service’s data storage needs.",
      "Use Spring Security, JWT, and RBAC to authenticate users, control access, and protect system resources.",
      "Apply cosine similarity to generate product recommendations.",
    ],
  },
};

type Props = {
  show: boolean;
  onHide: () => void;
  language: keyof typeof content;
};

export default function ProjectThesisModal({ show, onHide, language }: Props) {
  const text = content[language];

  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      size="xl"
      scrollable
      className="project-detail-modal"
      aria-labelledby="project-thesis-modal-title"
    >
      <Modal.Header closeButton closeLabel={text.closeLabel}>
        <div className="project-modal-heading">
          <Modal.Title id="project-thesis-modal-title">
            Furniture E-commerce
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

        <div className="project-modal-section">
          <h3>
            <Network size={19} aria-hidden="true" />
            {text.architectureHeading}
          </h3>

          <ul className="project-detail-list">
            {text.architecture.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </Modal.Body>
    </Modal>
  );
}