import locoArtMarketImage from "../assets/LOCO-logo.png";
import microserviceImage from "../assets/microservice_img.png";

export const projects = [
  {
    id: "loco",
    content: {
      vi: {
        title: "OHQUAO & LÔCÔ Art Market",
        subtitle: "Hệ thống quản lý và đặt gian hàng trực tuyến",
        description:
          "Phát triển hệ thống quản lý sơ đồ gian hàng và sự kiện, cho phép các thương hiệu đủ điều kiện tự đặt gian hàng trực tuyến. Hệ thống kiểm tra điều kiện đăng ký và xử lý các lượt đặt đồng thời.",
      },
      en: {
        title: "OHQUAO & LÔCÔ Art Market",
        subtitle: "Online booth booking and management system",
        description:
          "Developed a system for managing events and floor plans that lets eligible vendors book booths online. The system verifies vendor eligibility and handles concurrent bookings.",
      },
    },
    image: locoArtMarketImage,
    technologies: [
      "React",
      "TypeScript",
      "NestJS",
      "MySQL",
      "AWS Amplify",
      "Render",
    ],
    website: "https://locoartmarket.com",
  },
  {
    id: "thesis",
    content: {
      vi: {
        title: "Website thương mại điện tử nội thất",
        subtitle: "Nền tảng thương mại điện tử theo kiến trúc microservices",
        description:
          "Xây dựng nền tảng bán nội thất theo kiến trúc microservices với Kafka, Eureka và API Gateway. Hệ thống hỗ trợ xác thực JWT, phân quyền theo vai trò, thanh toán qua VNPay, vận chuyển qua GHN và gợi ý sản phẩm.",
      },
      en: {
        title: "Furniture E-commerce Website",
        subtitle: "Microservices-based e-commerce platform",
        description:
          "Built a furniture e-commerce platform using Kafka, Eureka, and an API gateway. It supports JWT authentication, role-based access control, VNPay payments, GHN shipping, and product recommendations.",
      },
    },
    image: microserviceImage,
    technologies: [
      "Java",
      "Spring Boot",
      "Kafka",
      "MySQL",
      "MongoDB",
      "React",
      "TypeScript",
    ],
  },
] as const;