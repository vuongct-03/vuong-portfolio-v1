import { Container, Row, Col } from "react-bootstrap";
import { useEffect, useState } from "react";

// import "../../App.css";

import Intro from "../../layouts/Intro";
import Projects from "./Projects";
import "./Dekon.css";
import Skills from "../../layouts/Skills";

export default function Dekon() {
  const [language, setLanguage] = useState<"vi" | "en">(() =>
    localStorage.getItem("dekon-language") === "vi" ? "vi" : "en"
  );

  useEffect(() => {
    localStorage.setItem("dekon-language", language);
    document.documentElement.lang = language;
  }, [language]);

  const isVi = language === "vi";


  return (
    <Container className="portfolio-container">

      {/* CHUYỂN ĐỔI NGÔN NGỮ */}
      <div
        role="group"
        className="d-flex justify-content-end gap-2 pt-3"
        aria-label={isVi ? "Ngôn ngữ" : "Language"}
      >
        <button
          type="button"
          className={`btn btn-sm ${
            isVi ? "btn-light" : "btn-outline-light"
          }`}
          aria-pressed={isVi}
          onClick={() => setLanguage("vi")}
        >
          VI
        </button>

        <button
          type="button"
          className={`btn btn-sm ${
            !isVi ? "btn-light" : "btn-outline-light"
          }`}
          aria-pressed={!isVi}
          onClick={() => setLanguage("en")}
        >
          EN
        </button>
      </div>

      <Row className="g-0 w-100">

        {/* ========== CỘT TRÁI ========== */}
        <Col lg={5}>
          <aside className="portfolio-sidebar">
            <Intro language={language} />
          </aside>
        </Col>

        {/* ========== CỘT PHẢI ========== */}
        <Col lg={7}>
          <main className="portfolio-content">

            {/* GIỚI THIỆU */}
            <section className="mb-5">
            <h2 className="mb-3">
                {isVi ? "Giới thiệu" : "About Me"}
            </h2>

            <p>
                {isVi
                ? "Đã hoàn thành chương trình đào tạo ngành công nghệ thông tin, chuyên ngành hệ thống thông tin tại Trường Đại học Công nghệ Kỹ thuật TP.HCM. Em có nền tảng về lập trình hướng đối tượng, phát triển ứng dụng web, cơ sở dữ liệu cùng kinh nghiệm triển khai các dự án phần mềm thực tế."
                : "I have completed the Information Systems program at Ho Chi Minh City University of Technology and Education. I have a foundation in object-oriented programming, data structures and algorithms, web development, database management, and hands-on experience in real-world software projects."}
            </p>

            <p>
                {isVi
                ? "Em mong muốn phát triển sự nghiệp trong lĩnh vực kỹ thuật phần mềm, nâng cao năng lực chuyên môn và học hỏi kinh nghiệm từ các kỹ sư đi trước. Hiện tại, em có thể tham gia thực tập toàn thời gian và mong muốn có cơ hội trở thành nhân viên chính thức sau kỳ thực tập."
                : "I aspire to build a career in software engineering, strengthen my technical expertise, and learn from experienced engineers. I am currently available for a full-time internship and hope to become a full-time employee after completing the internship program."}
            </p>
            </section>

            {/* HỌC VẤN */}
            <section className="mb-5">
                <h2 className="mb-3">
                    {isVi ? "Học vấn" : "Education"}
                </h2>

                <h5>
                    {isVi
                    ? "Trường Đại học Công nghệ Kỹ thuật TP.HCM"
                    : "Ho Chi Minh City University of Technology and Education"}
                </h5>

                <p>
                    {isVi
                    ? "Chuyên ngành: Hệ thống thông tin"
                    : "Major: Information Systems"}
                </p>

                <ul>
                    <li>
                    <li>
                      {isVi
                        ? "Điểm trung bình tích lũy: 7.2/10"
                        : "Cumulative GPA: 7.2/10"}
                    </li>
                    {isVi
                        ? "Điểm đồ án tốt nghiệp: 8.3/10"
                        : "Graduation Thesis Score: 8.3/10"}
                    </li>

                    {/* <li>
                    {isVi
                        ? "Có thể thực tập toàn thời gian."
                        : "Available for a full-time internship."}
                    </li> */}
                </ul>
            </section>

            {/* KỸ NĂNG CHUYÊN MÔN */}
                      <Skills language={language}></Skills>


           
              <Projects language={language}></Projects>
            {/* KỸ NĂNG MỀM */}
            <section className="mb-5">
              <h2 className="mb-3">
                {isVi ? "Kỹ năng mềm" : "Soft Skills"}
              </h2>

              <ul>
                <li className="mb-2">
                  {isVi
                    ? "Tư duy logic và khả năng giải quyết vấn đề."
                    : "Logical thinking and problem-solving."}
                </li>

                <li className="mb-2">
                  {isVi
                    ? "Khả năng tự học và thích nghi với công nghệ mới."
                    : "Self-learning and adaptability to new technologies."}
                </li>

                <li className="mb-2">
                  {isVi
                    ? "Giao tiếp và làm việc nhóm."
                    : "Communication and teamwork."}
                </li>

                {/* <li className="mb-2">
                  {isVi
                    ? "Tinh thần trách nhiệm và quản lý thời gian."
                    : "Responsibility and time management."}
                </li> */}
              </ul>
            </section>

            {/* NGOẠI NGỮ */}
            <section className="mb-5">
              <h2 className="mb-3">
                {isVi ? "Ngoại ngữ" : "Languages"}
              </h2>

              <h5>English – VSTEP B1</h5>

              <p>Overall: 5.5/10</p>

              <Row className="g-3">
                {[
                  {
                    name: isVi ? "Nghe" : "Listening",
                    score: 5.5,
                  },
                  {
                    name: isVi ? "Nói" : "Speaking",
                    score: 5.0,
                  },
                  {
                    name: isVi ? "Đọc" : "Reading",
                    score: 6.0,
                  },
                  {
                    name: isVi ? "Viết" : "Writing",
                    score: 6.0,
                  },
                ].map((item) => (
                  <Col xs={6} md={3} key={item.name}>
                    <div className="border rounded p-3 text-center">
                      <h4 className="mb-1">
                        {item.score.toFixed(1)}
                      </h4>

                      <span>{item.name}</span>
                    </div>
                  </Col>
                ))}
              </Row>

              <p className="mt-3">
                {isVi
                  ? "Có khả năng đọc hiểu tài liệu kỹ thuật tiếng Anh."
                  : "Able to read technical documentation in English."}
              </p>
            </section>

          </main>
        </Col>
      </Row>
    </Container>
  );
}