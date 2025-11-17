"use client";
import Image from "next/image";
import { useState } from "react";
import { Modal } from "react-responsive-modal";
import type { Portfolio } from "@/lib/mockData/portfolioData";
import "react-responsive-modal/styles.css";

type PortfolioDetailsPopUpProps = {
  project: Portfolio;
  isOpen?: boolean;
  onClose?: () => void;
};

const PortfolioDetailsPopUp = ({
  project,
  isOpen: controlledOpen,
  onClose: controlledOnClose,
}: PortfolioDetailsPopUpProps) => {
  const [internalOpen, setInternalOpen] = useState(false);

  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const handleClose = () => {
    if (controlledOnClose) {
      controlledOnClose();
    } else {
      setInternalOpen(false);
    }
  };

  return (
    <>
      {controlledOpen === undefined && (
        <div
          onClick={() => setInternalOpen(true)}
          className="rounded-btn modal-popup"
        >
          View <i className="bi bi-arrow-up-right" />
        </div>
      )}

      <Modal
        open={open}
        onClose={handleClose}
        classNames={{ closeButton: "mfp-close", modal: "popup_content_area" }}
        styles={{
          closeButton: { display: "none" },
          modal: {
            padding: 0,
            backgroundColor: "transparent",
            margin: "75px 20px",
            overflow: "visible",
          },
        }}
      >
        <div className="mfp-close" onClick={handleClose}>
          ×
        </div>
        <div className="popup_content_area">
          <div className="popup_modal_content">
            <div className="project-info-wrapper">
              <div className="thumbnail-wrapper">
                <Image
                  width={746}
                  height={529}
                  sizes="100vw"
                  src={project.img}
                  alt={project.title}
                />
              </div>
              <div className="project-client-meta">
                {project.role && (
                  <div className="client-meta">
                    <p>Role:</p>
                    <h6>{project.role}</h6>
                  </div>
                )}
                <div className="client-meta">
                  <p>Category:</p>
                  <h6>
                    {project.category
                      .map((cat) => {
                        const categoryMap: Record<string, string> = {
                          reactjs: "ReactJS",
                          php: "PHP",
                          laravel: "Laravel",
                          wordpress: "WordPress",
                          html_css_js: "HTML/CSS/JavaScript",
                        };
                        return categoryMap[cat] || cat;
                      })
                      .join(", ")}
                  </h6>
                </div>
                {project.link && (
                  <div className="client-meta">
                    <p>Live Project:</p>
                    <h6>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "inherit", textDecoration: "none" }}
                      >
                        View Project <i className="bi bi-arrow-up-right" />
                      </a>
                    </h6>
                  </div>
                )}
              </div>
              <hr className="hr w-100" />
              <div className="project-details">
                <h3>{project.title}</h3>
                {project.tech && (
                  <div style={{ marginBottom: "20px", marginTop: "20px" }}>
                    <p>
                      <strong>Tech Stack:</strong> {project.tech}
                    </p>
                  </div>
                )}
                {project.description && (
                  <p style={{ marginTop: "20px" }}>{project.description}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default PortfolioDetailsPopUp;
