import Image from "next/image";
import Link from "next/link";

const About = () => {
  return (
    <section id="about" className="about section-pt">
      <div className="container wow fadeInUp" data-wow-delay=".3s">
        <div className="section-title">
          <h3>About Me</h3>
          <span />
        </div>
        <h3
          className="about-info wow fadeInUp"
          data-wow-delay=".4s"
          style={{ fontSize: "40px" }}
        >
          I am a Web Developer with over 2+ years of experience in the{" "}
          <span className="txt-orange">Digital Marketing Industry</span>. I
          specialize in creating responsive, user-focused websites that blend
          clean design with strong performance. I take pride in delivering
          impactful digital solutions that help businesses grow and succeed
          online.
        </h3>
        <div className="row">
          <div className="col-md-6 d-inline-flex flex-column justify-content-between">
            <div className="year-exp wow fadeInLeft" data-wow-delay=".5s">
              <div className="year-exp-txt text-center text-md-start">
                <span>2+</span>
                <h4 className="text-center text-md-start">
                  Years
                  <br />
                  Experience
                </h4>
              </div>
            </div>
            <Link href="#" className="bttn-round">
              <span className="btn-txt">
                About Me <i className="bi bi-arrow-up-right" />
              </span>
            </Link>
          </div>
          <div className="col-md-6">
            <figure className="wow fadeInRight" data-wow-delay=".5s">
              <Image
                width={636}
                height={614}
                sizes="100vw"
                src="/images/about/profile-pic.png"
                alt="creativemela"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
