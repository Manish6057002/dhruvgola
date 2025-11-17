"use client";

import { skills } from "@/lib/mockData/skillsData";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiWordpress,
  SiShopify,
  SiBootstrap,
  SiTailwindcss,
  SiVite,
  SiPhp,
  SiLaravel,
  SiNextdotjs,
  SiExpress,
  SiNodedotjs,
  SiMysql,
  SiCanva,
} from "react-icons/si";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const iconMap: Record<
  string,
  React.ComponentType<{ size?: number; className?: string; color?: string }>
> = {
  html5: SiHtml5,
  css3: SiCss3,
  javascript: SiJavascript,
  react: SiReact,
  wordpress: SiWordpress,
  shopify: SiShopify,
  bootstrap: SiBootstrap,
  tailwindcss: SiTailwindcss,
  vite: SiVite,
  php: SiPhp,
  laravel: SiLaravel,
  nextjs: SiNextdotjs,
  express: SiExpress,
  nodejs: SiNodedotjs,
  mysql: SiMysql,
  canva: SiCanva,
};

const iconColors: Record<string, string> = {
  html5: "#E34F26",
  css3: "#1572B6",
  javascript: "#F7DF1E",
  react: "#61DAFB",
  wordpress: "#21759B",
  shopify: "#96BF48",
  bootstrap: "#7952B3",
  tailwindcss: "#06B6D4",
  vite: "#646CFF",
  php: "#777BB4",
  laravel: "#FF2D20",
  nextjs: "#000000",
  express: "#000000",
  nodejs: "#339933",
  mysql: "#4479A1",
  canva: "#00C4CC",
};

const Skills = () => {
  return (
    <section className="skills section-pt z-3">
      <Swiper
        loop
        speed={2000}
        autoplay={{
          delay: 2000,
        }}
        breakpoints={{
          0: { slidesPerView: 1 },
          438: { slidesPerView: 2 },
          650: { slidesPerView: 3 },
          768: { slidesPerView: 3 },
          850: { slidesPerView: 4 },
          1050: { slidesPerView: 5 },
          1270: { slidesPerView: 6 },
          1470: { slidesPerView: 7 },
          1700: { slidesPerView: 8 },
        }}
        modules={[Autoplay]}
        className="skills-slider container-md wow fadeInUp"
        data-wow-delay=".3s"
      >
        {skills.map((skill, index) => {
          const IconComponent = iconMap[skill.icon];
          const iconColor = iconColors[skill.icon] || "#000";
          return (
            <SwiperSlide key={index}>
              <div className="skill-item">
                <figure>
                  {IconComponent && (
                    <IconComponent size={73} color={iconColor} />
                  )}
                </figure>
                <div className="skill-txt">
                  <span>{skill.name}</span>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </section>
  );
};

export default Skills;
