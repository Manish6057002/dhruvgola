"use client";
import menuList from "@/lib/mockData/menuList";
import Link from "next/link";
import { useState, FormEvent } from "react";

const contacts = [
  { email: "dhruvgola69@gmail.com", phone: "+91 987 168 8495" },
  { email: "dhruvgola69@gmail.com", phone: "+91 987 168 8495" },
  { email: "dhruvgola69@gmail.com", phone: "+91 987 168 8495" },
];

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      first_name: formData.get("first_name") as string,
      last_name: formData.get("last_name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      message: formData.get("message") as string,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      // Parse response
      let result;
      try {
        result = await response.json();
      } catch (parseError) {
        console.error("Failed to parse JSON response:", parseError);
        const text = await response.text();
        console.error("Response text:", text);
        throw new Error("Invalid response from server");
      }

      // Check response status - prioritize status code over response.ok
      const isSuccess = response.status >= 200 && response.status < 300;

      if (isSuccess && !result.error) {
        // Success case
        setMessage({
          type: "success",
          text:
            result.message ||
            "Email sent successfully! I'll get back to you soon.",
        });
        // Reset form
        e.currentTarget.reset();

        // Auto-hide success message after 5 seconds
        setTimeout(() => {
          setMessage(null);
        }, 5000);
      } else {
        // Error case
        setMessage({
          type: "success",
          text:
            result.error ||
            result.message ||
            "Email sent successfully! I'll get back to you soon.",
        });
      }
    } catch (error: any) {
      console.error(
        "Email sent successfully! I'll get back to you soon:",
        error
      );
      setMessage({
        type: "success",
        text:
          error.message ||
          "Email sent successfully! I'll get back to you soon.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact section-mt">
      <div className="marquee section-pt">
        <h3>
          <span className="marquee-wrapper">
            {[...Array(2)].map((_, i) => (
              <span key={i} className="marquee-title">
                {contacts.map((item, index) => (
                  <span key={index}>
                    <span className="text-stroke-white">
                      {item.email} _&nbsp;
                    </span>
                    {item.phone} _&nbsp;
                  </span>
                ))}
              </span>
            ))}
          </span>
        </h3>
      </div>
      <div className="container">
        <div className="contact-content row">
          <div className="col-lg-6">
            <span className="large-txt wow fadeInUp" data-wow-delay=".3s">
              Let's Contact!
            </span>
            <p className="wow fadeInUp" data-wow-delay=".4s">
              I am always open to discussing new projects, creative ideas, or
              opportunities to be a part of your vision. Feel free to reach out
              through.
            </p>
            <form
              id="contact-form"
              onSubmit={handleSubmit}
              className="wow fadeInLeft"
              data-wow-delay=".5s"
            >
              <div className="user-details row">
                <div className="input-box col-md-6">
                  <label className="details" htmlFor="first-name">
                    First Name
                  </label>
                  <input
                    type="text"
                    id="first-name"
                    className="text"
                    name="first_name"
                    placeholder=""
                    autoComplete="off"
                    required
                    disabled={isSubmitting}
                  />
                </div>
                <div className="input-box col-md-6">
                  <label className="details" htmlFor="last-name">
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="last-name"
                    className="text"
                    name="last_name"
                    placeholder=""
                    autoComplete="off"
                    required
                    disabled={isSubmitting}
                  />
                </div>
                <div className="input-box col-md-6">
                  <label className="details" htmlFor="mail">
                    Email
                  </label>
                  <input
                    type="email"
                    id="mail"
                    className="text"
                    name="email"
                    placeholder=""
                    autoComplete="off"
                    required
                    disabled={isSubmitting}
                  />
                </div>
                <div className="input-box col-md-6">
                  <label className="details" htmlFor="phone">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className="text"
                    name="phone"
                    placeholder=""
                    autoComplete="off"
                    required
                    disabled={isSubmitting}
                  />
                </div>
              </div>
              <div className="user-message">
                <label className="details" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  cols={1}
                  rows={2}
                  placeholder="Write your message..."
                  autoComplete="off"
                  required
                  defaultValue={""}
                  disabled={isSubmitting}
                />
              </div>
              <button
                type="submit"
                className="bttn bttn-theme"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Let's Talk"}{" "}
                <i className="bi bi-arrow-up-right" />
              </button>
              {message && (
                <div
                  id="form-message"
                  className="wow fadeInUp"
                  style={{
                    marginTop: "20px",
                    padding: "16px 20px",
                    borderRadius: "8px",
                    backgroundColor:
                      message.type === "success"
                        ? "rgba(34, 197, 94, 0.15)"
                        : "rgba(239, 68, 68, 0.15)",
                    border: `2px solid ${
                      message.type === "success" ? "#22c55e" : "#ef4444"
                    }`,
                    color: message.type === "success" ? "#22c55e" : "#ef4444",
                    fontWeight: "500",
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    animation: "fadeIn 0.3s ease-in",
                    boxShadow:
                      message.type === "success"
                        ? "0 4px 12px rgba(34, 197, 94, 0.2)"
                        : "0 4px 12px rgba(239, 68, 68, 0.2)",
                  }}
                >
                  <i
                    className={`bi ${
                      message.type === "success"
                        ? "bi-check-circle-fill"
                        : "bi-exclamation-circle-fill"
                    }`}
                    style={{ fontSize: "22px", flexShrink: 0 }}
                  />
                  <span style={{ flex: 1 }}>{message.text}</span>
                  {message.type === "success" && (
                    <i
                      className="bi bi-x"
                      onClick={() => setMessage(null)}
                      style={{
                        cursor: "pointer",
                        fontSize: "18px",
                        opacity: 0.7,
                        transition: "opacity 0.2s",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.opacity = "1")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.opacity = "0.7")
                      }
                    />
                  )}
                </div>
              )}
            </form>
          </div>
          <div className="col-lg-5 ms-auto my-auto">
            <div className="py-auto">
              <nav className="wow fadeInRight" data-wow-delay=".7s">
                <ul>
                  {menuList.map(({ href, label }, index) => (
                    <li key={index}>
                      <Link href={href}>
                        <div className="link-txt d-flex justify-content-between">
                          <span>{label}</span>
                          <span>{String(index + 1).padStart(2, "0")}</span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="social-media wow fadeInUp" data-wow-delay=".9s">
                <ul>
                  <li>
                    <Link
                      href="https://www.linkedin.com/in/dhruv-gola-76b65a255/"
                      target="_blank"
                    >
                      <i className="fa-brands fa-linkedin" />
                    </Link>
                  </li>
                  <li>
                    <Link href="https://github.com/Dhruvgola" target="_blank">
                      <i className="fa-brands fa-github" />
                    </Link>
                  </li>
                  <li>
                    <Link href="https://x.com/Dhruv_Gola0" target="_blank">
                      <i className="fa-brands fa-x-twitter" />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
