
import {
  Container,
  Row,
  Col,
} from "react-bootstrap";


import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css";

import { useEffect, useState } from "react";
import Intro from "../layouts/Intro";
import About from "../layouts/About";
import Skills from "../layouts/Skills";
import Projects from "../layouts/Projects";
import Knowledge from "../layouts/Knowledge";


export default function VuongPortfolio() {
  const [language, setLanguage] = useState<"vi" | "en">(() =>
    localStorage.getItem("portfolio-language") === "en" ? "en" : "vi"
  );

  useEffect(() => {
    localStorage.setItem("portfolio-language", language);
    document.documentElement.lang = language;
  }, [language]);
  
  return (
    <>

      <Container className="portfolio-container">
  <div
    role="group"
    className="d-flex justify-content-end gap-2 pt-3"
    aria-label={language === "vi" ? "Ngôn ngữ" : "Language"}
  >
    <button
      type="button"
      className={`btn btn-sm ${language === "vi" ? "btn-light" : "btn-outline-light"}`}
      aria-pressed={language === "vi"}
      onClick={() => setLanguage("vi")}
    >
      VI
    </button>

    <button
      type="button"
      className={`btn btn-sm ${language === "en" ? "btn-light" : "btn-outline-light"}`}
      aria-pressed={language === "en"}
      onClick={() => setLanguage("en")}
    >
      EN
    </button>
  </div>
        <Row className="g-0" style={{width: "100%"}}>

          {/* ========== CỘT TRÁI ========== */}
          <Col lg={5}>
            <aside className="portfolio-sidebar">
                  <Intro language={language}></Intro>

            </aside>
          </Col>

          
          {/* ========== CỘT PHẢI ========== */}
          <Col lg={7}>

            <main className="portfolio-content">

              {/* GIỚI THIỆU */}

              <About language={language} />
              {/* KỸ NĂNG */}

                  <Skills language={language}></Skills>
              {/* KINH NGHIỆM */}
                  {/* <Experience></Experience> */}
              {/* DỰ ÁN */}
                  <Projects language={language}></Projects>
              {/* Kiến thức */}
                  {/* <Knowledge></Knowledge> */}
                  <Knowledge language={language} />
            </main>
          </Col>
        </Row>
      </Container>
    </>
  );
}
