import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Badge, Button, Card, Col, Row } from "react-bootstrap";

import { projects } from "../../data/projects";
import ProjectLoCoModal from "../../Modal/ProjectLoCoModal";
import ProjectThesisModal from "../../Modal/ProjectThesisModal";

const labels = {
  vi: {
    heading: "DỰ ÁN TIÊU BIỂU",
    details: "Xem chi tiết dự án",
    repositories: "Mã nguồn GitHub",
    score: "Điểm đồ án",
  },
  en: {
    heading: "FEATURED PROJECTS",
    details: "View project details",
    repositories: "GitHub Repositories",
    score: "Thesis Score",
  },
};

const thesisRepositories = [
  {
    name: "Frontend",
    url: "https://github.com/vuongct-03/fe-kltn",
  },
  {
    name: "Product Service",
    url: "https://github.com/vuongct-03/product-service-v2",
  },
  {
    name: "Order Service",
    url: "https://github.com/vuongct-03/order-service-v2",
  },
  {
    name: "User Service",
    url: "https://github.com/vuongct-03/user-service-v2",
  },
];

type ProjectId = (typeof projects)[number]["id"];

type ProjectsProps = {
  language: keyof typeof labels;
};

export default function Projects({ language }: ProjectsProps) {
  const [activeProject, setActiveProject] =
    useState<ProjectId | null>(null);

  const { heading, details, repositories, score } = labels[language];

  const closeProject = () => setActiveProject(null);

  return (
    <>
      <section id="projects" className="portfolio-section">
        <h2 className="section-title">{heading}</h2>

        <Row className="g-3">
          {projects.map((project) => {
            const { title, subtitle, description } =
              project.content[language];

            const isThesis = project.id === "thesis";

            return (
              <Col xs={12} key={project.id}>
                <Card className="portfolio-card project-card">
                  <Card.Body>
                    <Row className="g-3">

                      {/* HÌNH ẢNH DỰ ÁN */}
                      {project.image && (
                        <Col xs={12} sm={4}>
                          <div className="project-image">
                            <img
                              src={project.image}
                              alt={title}
                              loading="lazy"
                              style={{
                                width: "100%",
                                height: "60%",
                              }}
                            />
                          </div>
                        </Col>
                      )}

                      {/* TIÊU ĐỀ DỰ ÁN */}
                      <Col xs={12} sm={project.image ? 8 : 12}>
                        <h3 className="card-heading">
                          {title}
                        </h3>

                        <p className="project-subtitle">
                          {subtitle}
                        </p>

                        {isThesis && (
                          <p
                            className="fw-semibold mb-0"
                            style={{ color: "#5eead4" }}
                          >
                            {score}: 8.3/10
                          </p>
                        )}
                      </Col>

                      {/* MÔ TẢ DỰ ÁN */}
                      <Col xs={12}>
                        <p>{description}</p>

                        {/* CÔNG NGHỆ */}
                        <div className="d-flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <Badge
                              key={tech}
                              className="portfolio-tech"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>

                        {/* GITHUB REPOSITORIES */}
                        {isThesis && (
                          <div className="mt-4 mb-3">
                            <h6 className="d-flex align-items-center gap-2">
                              {repositories}
                            </h6>

                            <div className="d-flex flex-wrap gap-2">
                              {thesisRepositories.map((repo) => (
                                <a
                                  key={repo.name}
                                  href={repo.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="d-inline-flex align-items-center gap-2
                                  text-decoration-none rounded px-3 py-2"
                                  style={{
                                    color: "#5eead4",
                                    border: "1px solid #5eead440",
                                  }}
                                >

                                  {repo.name}

                                  <ArrowUpRight size={14} />
                                </a>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* XEM CHI TIẾT */}
                        <Button
                          variant="link"
                          className="project-detail-button"
                          onClick={() => setActiveProject(project.id)}
                          style={{ color: "#5eead4" }}
                        >
                          {details}{" "}
                          <ArrowUpRight
                            size={16}
                            aria-hidden="true"
                          />
                        </Button>
                      </Col>

                    </Row>
                  </Card.Body>
                </Card>
              </Col>
            );
          })}
        </Row>
      </section>

      {/* MODAL LÔCÔ ART MARKET */}
      <ProjectLoCoModal
        show={activeProject === "loco"}
        onHide={closeProject}
        language={language}
      />

      {/* MODAL ĐỒ ÁN TỐT NGHIỆP */}
      <ProjectThesisModal
        show={activeProject === "thesis"}
        onHide={closeProject}
        language={language}
      />
    </>
  );
}