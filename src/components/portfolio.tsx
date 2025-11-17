"use client";
import { portfolioData } from "@/lib/mockData/portfolioData";
import Image from "next/image";
import { useState } from "react";
import PortfolioDetailsPopUp from "./portfolioDetailsPopUp";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const filters = [
  { label: "All", filter: "all" },
  { label: "ReactJS", filter: "reactjs" },
  { label: "PHP", filter: "php" },
  { label: "Laravel", filter: "laravel" },
  { label: "WordPress", filter: "wordpress" },
  { label: "HTML/CSS/JavaScript", filter: "html_css_js" },
];
const Portfolio = () => {
  const [selectedCategory, setselectedCategory] = useState("all");
  const [selectedProject, setSelectedProject] = useState<
    (typeof portfolioData)[0] | null
  >(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredItems = portfolioData.filter(({ category }) => {
    if (selectedCategory === "all") return true;
    return category.includes(selectedCategory);
  });

  const handleProjectClick = (project: (typeof portfolioData)[0]) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <section id="portfolio" className="projects section-mt">
      <div className="projects-wrapper">
        <div className="container">
          <div className="section-title-wrapper row">
            <div className="col-xxl-5 col-12">
              <div className="section-title wow fadeInUp" data-wow-delay=".3s">
                <h3>My Projects</h3>
                <span />
              </div>
            </div>
            <div className="col-xxl-7 col-12">
              {/* filter buttons */}
              <nav className="project-filter">
                <ul
                  className="d-flex flex-wrap justify-content-xxl-end wow fadeInUp"
                  data-wow-delay=".4s"
                >
                  {filters.map((f, i) => (
                    <li key={i} onClick={() => setselectedCategory(f.filter)}>
                      <span
                        className={
                          f.filter === selectedCategory ? "active" : ""
                        }
                        data-filter={f.filter}
                      >
                        {f.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
          <div className="projects-container">
            <Swiper
              key={selectedCategory}
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={30}
              slidesPerView={1}
              navigation
              pagination={{ clickable: true }}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              breakpoints={{
                640: {
                  slidesPerView: 1,
                },
                768: {
                  slidesPerView: 2,
                },
                1024: {
                  slidesPerView: 2,
                },
                1280: {
                  slidesPerView: 2,
                },
              }}
              className="portfolio-slider wow fadeInUp"
              data-wow-delay=".6s"
            >
              {filteredItems.map((project, index) => (
                <SwiperSlide key={project.id}>
                  <div className="project-slide-item">
                    <div
                      className="project-item"
                      onClick={() => handleProjectClick(project)}
                      style={{ cursor: "pointer" }}
                    >
                      <figure>
                        <Image
                          width={746}
                          height={529}
                          sizes="100vw"
                          src={project.img}
                          alt={project.title}
                        />
                      </figure>
                      <div className="overlay-content">
                        <div className="rounded-btn modal-popup">
                          View <i className="bi bi-arrow-up-right" />
                        </div>
                        <h4 className="title">{project.title}</h4>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          {selectedProject && (
            <PortfolioDetailsPopUp
              project={selectedProject}
              isOpen={isModalOpen}
              onClose={() => {
                setIsModalOpen(false);
                setSelectedProject(null);
              }}
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
