import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Badge, Button, Card, Col, Row } from "react-bootstrap";

import { projects } from "../data/projects";
import ProjectLoCoModal from "../Modal/ProjectLoCoModal";
import ProjectThesisModal from "../Modal/ProjectThesisModal";

const labels = {
  vi: {
    heading: "DỰ ÁN TIÊU BIỂU",
    details: "Xem chi tiết dự án",
  },
  en: {
    heading: "FEATURED PROJECTS",
    details: "View project details",
  },
};

type ProjectId = (typeof projects)[number]["id"];

type ProjectsProps = {
  language: keyof typeof labels;
};

export default function Projects({ language }: ProjectsProps) {
  const [activeProject, setActiveProject] = useState<ProjectId | null>(null);
  const { heading, details } = labels[language];

  const closeProject = () => setActiveProject(null);

  return (
    <>
      <section id="projects" className="portfolio-section">
        <h2 className="section-title">{heading}</h2>

        <Row className="g-3">
          {projects.map((project) => {
            const { title, subtitle, description } = project.content[language];

            return (
              <Col xs={12} key={project.id}>
                <Card className="portfolio-card project-card">
                  <Card.Body>
                    <Row className="g-3">
                      {project.image && (
                        <Col xs={12} sm={4}>
                          <div className="project-image">
                            <img
                              src={project.image}
                              alt={title}
                              loading="lazy"
                              style={{ width: "100%", height: "60%" }}
                            />
                          </div>
                        </Col>
                      )}

                      <Col xs={12} sm={project.image ? 8 : 12}>
                        <h3 className="card-heading">{title}</h3>
                        <p className="project-subtitle">{subtitle}</p>
                      </Col>

                      <Col xs={12}>
                        <p>{description}</p>

                        <div className="d-flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <Badge key={tech} className="portfolio-tech">
                              {tech}
                            </Badge>
                          ))}
                        </div>

                        <Button
                          variant="link"
                          className="project-detail-button"
                          onClick={() => setActiveProject(project.id)}
                          style={{ color: "#5eead4" }}
                        >
                          {details}{" "}
                          <ArrowUpRight size={16} aria-hidden="true" />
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

      <ProjectLoCoModal
        show={activeProject === "loco"}
        onHide={closeProject}
        language={language}
      />

      <ProjectThesisModal
        show={activeProject === "thesis"}
        onHide={closeProject}
        language={language}
      />
    </>
  );
}