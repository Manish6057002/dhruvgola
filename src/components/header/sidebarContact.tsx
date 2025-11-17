import Link from "next/link";
import { Dispatch, SetStateAction } from "react";

const SidebarContact = ({
  isSidebarOpen,
  setIsSidebarOpen,
}: {
  isSidebarOpen: boolean;
  setIsSidebarOpen: Dispatch<SetStateAction<boolean>>;
}) => {
  return (
    <>
      <div
        className={`subside-barmenu sub-contact ${
          isSidebarOpen ? "active" : ""
        }`}
      >
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="remove-click d-flex justify-content-center align-items-center"
        >
          <i className="bi bi-x-lg" />
        </div>
        <div className="sub-contact-wrapper d-grid">
          {/* <Link href="index-2.html" class="side-logo">
              <img src="assets/img/logo/logo.png" alt="img">
          </a> */}
          <Link href="/" className="logo">
            <h4>
              Dhruv<span className="txt-orange">Gola</span>
            </h4>
          </Link>
          <p>
            I believe that collaboration and creativity are the driving forces
            behind meaningful progress. I’m dedicated to bringing a fresh
            perspective and innovative solutions to every project I undertake.
          </p>
          <div className="sub-contact-left d-grid">
            <div className="sub-contac-item">
              <div className="address-widget">
                <span className="address d-block">address</span>
                <span className="textp">Paharganj, New Delhi</span>
              </div>
            </div>
            <div className="sub-contac-item">
              <div className="address-widget">
                <span className="address d-block">email</span>
                <Link href="#" className="textp">
                  dhruvgola69@gmail.com
                </Link>
              </div>
            </div>
            <div className="sub-contac-item">
              <div className="address-widget">
                <span className="address d-block">call now</span>
                <Link href="jasacript:void(0)" className="textp">
                  +91 987 168 8495
                </Link>
              </div>
            </div>
          </div>
          <div className="sub-contac-right mb-60 position-relative">
            <ul className="social d-flex gap-3">
              <li>
                <Link
                  href="https://www.linkedin.com/in/dhruv-gola-76b65a255/"
                  target="_blank"
                >
                  <i className="bi bi-linkedin" />
                </Link>
              </li>
              <li>
                <Link href="https://github.com/Dhruvgola" target="_blank">
                  <i className="bi bi-github" />
                </Link>
              </li>
              <li>
                <Link href="https://x.com/Dhruv_Gola0" target="_blank">
                  <i className="fa-brands fa-x-twitter" />
                </Link>
              </li>
            </ul>
          </div>
          <Link
            href="#contact"
            className="d-flex justify-content-center lets-talk-btn align-items-center gap-2"
          >
            <span className="get-text">Let's Talk</span>
            <span>
              <i className="bi bi-arrow-up-right" />
            </span>
          </Link>
        </div>
      </div>
    </>
  );
};

export default SidebarContact;
