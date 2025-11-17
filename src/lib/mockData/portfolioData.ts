export type Portfolio = {
  id: number;
  category: string[];
  size?: "big" | "mid";
  img: string;
  title: string;
  role?: string;
  tech?: string;
  link?: string;
  description?: string;
};

export const portfolioData: Portfolio[] = [
  {
    id: 1,
    category: ["wordpress"],
    img: "/images/portfolio-img/ammaindia.png",
    title: "Abacus Mental Mathematics Academy (AmmaIndia)",
    role: "WordPress Developer",
    tech: "WordPress, Elementor, Hostinger, cPanel",
    link: "https://ammaindia.com/",
    description:
      "I developed a fully responsive and user-friendly website for Abacus Mental Mathematics Academy. The project includes a clean UI/UX, organized course presentation, and an integrated online store with a secure payment gateway. The website is optimized for speed, performance, and mobile compatibility, with complete hosting setup and backend configuration.",
  },
  {
    id: 2,
    category: ["wordpress"],
    img: "/images/portfolio-img/eks.png",
    title: "EKS Kangen Store – E-commerce Platform",
    role: "WordPress E-commerce Developer",
    tech: "WordPress, WooCommerce, Elementor, Hostinger",
    link: "https://ekskangenstore.com/",
    description:
      "Built a modern and intuitive e-commerce website for premium Kangen water products. The platform showcases a wide range of items with detailed product pages, real-time shopping features, and responsive design. The website is optimized for seamless browsing, performance, and customer conversion.",
  },
  {
    id: 3,
    category: ["html_css_js"],
    img: "/images/portfolio-img/ecovaindia.png",
    title: "Ecova Sustainable Solution (ESS)",
    role: "Front-End Web Developer",
    tech: "HTML, CSS (Bootstrap), JavaScript, Direct Mail",
    link: "https://ecovaindia.com/",
    description:
      "Designed and developed an eco-themed, fully responsive website for an environmental consultancy firm. The project includes custom UI development, optimized performance, and integrated Direct Mail for smooth communication. The design aligns with the brand's sustainability mission while delivering a clean user experience.",
  },
  {
    id: 4,
    category: ["laravel"],
    img: "/images/portfolio-img/Attendance.png",
    title: "Progressive Graphics – Employee Attendance Dashboard",
    role: "Full-Stack Developer",
    tech: "Laravel, MySQL, Vite, Chatify",
    link: "https://attendance.performancemarketingcompany.com/",
    description:
      "Developed an advanced attendance management system with employee dashboards, admin-controlled clock-in/out functionality, real-time chat through Chatify, and monthly attendance export to Excel. The solution enhances workforce monitoring and streamlines attendance workflows.",
  },
  {
    id: 5,
    category: ["wordpress"],
    img: "/images/portfolio-img/Prudentlaw.png",
    title: "Prudent Law Chambers",
    role: "WordPress Developer",
    tech: "WordPress, Elementor",
    link: "https://prudentlawchambers.com/",
    description:
      "Designed a clean, authoritative legal consultancy website showcasing expertise in economic, corporate, and tax laws. Focused on professional layout, intuitive navigation, responsive design, and SEO optimization for improved online visibility.",
  },
  {
    id: 6,
    category: ["php"],
    img: "/images/portfolio-img/skyhightrip.png",
    title: "SkyHighTrip – Flight Search & Booking System",
    role: "PHP Developer",
    tech: "PHP, MySQL, JavaScript, Axios, HTML5, CSS, Amadeus API",
    link: "https://www.skyhightrip.com/",
    description:
      "Developed a powerful flight search and booking platform integrating the Amadeus API. Features include advanced search options, real-time flight results, autocomplete suggestions, fare calendars, filters, and detailed flight information—providing a full-featured booking experience.",
  },
  {
    id: 7,
    category: ["wordpress"],
    img: "/images/portfolio-img/Xrdigitech.png",
    title: "XR DigiTech – Corporate Website",
    role: "WordPress Developer",
    tech: "WordPress, Elementor, Hostinger, cPanel",
    link: "https://xrdigitech.com/",
    description:
      "Created a modern, responsive corporate website with optimized performance, clean UI, and smooth navigation. Managed hosting setup and cPanel configuration while ensuring the brand's digital transformation vision is clearly represented.",
  },
  {
    id: 8,
    category: ["wordpress"],
    img: "/images/portfolio-img/andslite.png",
    title: "Andslite – Electronics E-commerce Platform",
    role: "E-commerce Developer",
    tech: "WordPress, WooCommerce, Elementor, Hostinger",
    link: "https://andslite.com/",
    description:
      "Built a feature-rich e-commerce website for sustainable electronic products. Includes product catalog, detailed pages, secure payment gateway integration, and complete optimization for speed, mobile use, and user engagement.",
  },
  {
    id: 9,
    category: ["wordpress"],
    img: "/images/portfolio-img/smokesolution.png",
    title: "SmokeRight AE – Smoking Cabin & Air Purifier Solutions",
    role: "WordPress Developer",
    tech: "WordPress, Elementor, cPanel",
    link: "https://smokesolutionindia.com/",
    description:
      "Developed a professional website for a Dubai-based company offering smoking cabin and air purification solutions. Delivered a clean, responsive UI with optimized performance, SEO enhancements, and lead-generation-focused design.",
  },
  {
    id: 10,
    category: ["wordpress"],
    img: "/images/portfolio-img/icontravel.png",
    title: "Icon Travels – Travel Booking Website",
    role: "Web Developer",
    tech: "WordPress, Elementor, Hostinger",
    link: "https://icontravels.com/",
    description:
      "Built a travel booking platform with detailed travel packages, secure payment gateway, mobile-friendly design, and smooth navigation—helping travelers explore and book trips with ease.",
  },
  {
    id: 11,
    category: ["reactjs"],
    img: "/images/portfolio-img/car-rental.png",
    title: "Car Rental – React Frontend",
    role: "Front-End Developer",
    tech: "React.js, Tailwind CSS, JavaScript, AOS animations, Netlify",
    link: "https://car-rental-dhruvgola.netlify.app/",
    description:
      "Developed a fully responsive car rental UI with smooth transitions using AOS animations. Focused on clean layout, modern components, and optimized React architecture. Deployed on Netlify with fast performance.",
  },
  {
    id: 12,
    category: ["reactjs"],
    img: "/images/portfolio-img/flixxit.png",
    title: "Flixxit – Video Streaming Web App",
    role: "Full-Stack Developer",
    tech: "MERN Stack (MongoDB, Express, React, Node), Tailwind, Vite",
    link: "https://flixxit-frontend.vercel.app/",
    description:
      "Created a full-stack video streaming platform where users can browse and watch movies, series, and shows. Built using the MERN stack with a responsive UI, modular backend architecture, and smooth media browsing experience.",
  },
  {
    id: 13,
    category: ["laravel", "php"],
    img: "/images/portfolio-img/PerformanceMarketing.png",
    title: "Performance Marketing Platform",
    role: "Full-Stack Developer",
    tech: "PHP, Laravel, Bootstrap, MySQL, Mailer Integration",
    link: "https://performancemarketingcompany.com/",
    description:
      "I developed a complete digital marketing management system designed for performance-driven agencies and their clients. The platform enables users to submit marketing projects, track progress, and monitor ongoing tasks assigned to the company. Built using Laravel and Bootstrap, the system offers a smooth, responsive, and secure user experience. The backend includes advanced role management, project status tracking, automated email notifications (via Mailer), and an intuitive dashboard for both clients and administrators.",
  },
  {
    id: 14,
    category: ["reactjs"],
    img: "/images/portfolio-img/mrkahlon.png",
    title: "MR Kahlon Ltd — Construction Company (UK)",
    role: "Front-End Developer",
    tech: "React.js, Sass (SCSS)",
    link: "https://mrkahlonltd.com/",
    description:
      "I developed the official website for MR Kahlon Ltd, a UK-based construction company providing residential and commercial building services. The website is fully responsive, modern, and optimized for fast performance. Designed and built the complete frontend in React.js, styled with Sass (SCSS) for cleaner and scalable code, and created reusable components for hero sections, services, testimonials, and forms.",
  },
  {
    id: 15,
    category: ["reactjs"],
    img: "/images/portfolio-img/cashflow.png",
    title: "Cash Flow Summit 2026 — Event Website",
    role: "Front-End Developer",
    tech: "React.js, Sass (SCSS), JavaScript",
    link: "https://cashflowsummit.in/",
    description:
      "I developed the official website for Cash Flow Summit 2026, a large-scale business and finance event led by CA Jagmohan Singh, designed to help entrepreneurs and professionals master cash flow management. The platform is built with a modern React architecture, ensuring speed, scalability, and a premium event experience. Integrated a custom analytics feature to track total website visits, registration button clicks, and page engagement.",
  },
  {
    id: 16,
    category: ["wordpress"],
    img: "/images/portfolio-img/ammaindia.png",
    title: "SFB Cookies — Confectionery & Bakery Website",
    role: "WordPress Developer",
    tech: "WordPress, PHP, Elementor, Custom Theme, WooCommerce, Plugins",
    link: "https://sfbcookies.com/",
    description:
      "I developed the official website for SFB Cookies, a renowned eggless bakery brand with 22+ years of trust and global presence. The platform showcases their premium bakery products, reviews, global reach, corporate gifting solutions, and multiple store locations. Built on WordPress with Elementor and custom theme development, the website features dynamic sections for brand story, global statistics (8.7M+ KG products made, 7.5M+ customers served, 17+ countries), customer reviews with Google Reviews integration, branch locations system, product showcase, and social media integration. The website is fully responsive, SEO-optimized, and includes easy content management for the bakery team.",
  },
  {
    id: 17,
    category: ["wordpress"],
    img: "/images/portfolio-img/ram-ayana.png",
    title: "Ram-Ayana – Spiritual E-Commerce Store",
    role: "WordPress E-commerce Developer",
    tech: "WordPress, WooCommerce, PHP, Elementor, Custom Theme, Payment Gateway Integration",
    link: "https://ram-ayana.com/",
    description:
      "I developed the official e-commerce platform for Ram-Ayana, a premium spiritual gifting and devotional products brand offering dry fruit boxes, lenticular photo frames, religious décor, festival hampers, and divine gift sets. Built using WordPress & WooCommerce with Elementor and custom theme development, the website features a premium spiritual UI with full e-commerce functionality including product pages, shop filters, cart & checkout, secure payment gateway integration, custom product categories (Sacred Collection, Divine Décor, Festival Gift Offers, Metal Gift Boxes, Lenticular Photo Frames), multi-image product gallery, discount labels, Instagram feed integration, user account system, and mobile-first responsive design. The platform is optimized for gifting occasions like Diwali, Dhanteras, Chhath Puja, with fast loading speed and SEO optimization.",
  },
  {
    id: 18,
    category: ["wordpress"],
    img: "/images/portfolio-img/tirupati.png",
    title: "Tirupati Cabs – Taxi, Cab & Travel Booking Website",
    role: "WordPress Developer",
    tech: "WordPress, PHP, Elementor, Custom Theme, Booking Forms",
    link: "https://tirupaticabs.net/",
    description:
      "I developed the official website for Tirupati Cabs, a trusted travel company operating in New Delhi, Ambala, and Pathankot, offering cab rentals, taxi services, business travel solutions, and tourist vehicles. Built with WordPress and Elementor, the platform features a clean, modern taxi-service UI with booking forms for Local Travel, Tourist Cabs, Business Travel, and Tempo Traveller services. The website includes quick-call buttons for immediate cab booking, organized service pages and fleet categories, WhatsApp contact options, featured vehicle categories, commitment & mission section, contact & booking system with call-to-book feature, and comprehensive footer with office address, contact numbers, and email IDs. The site is fully responsive, mobile-friendly, SEO-optimized, and includes a customized backend for easy trip updates and content management.",
  },
  {
    id: 19,
    category: ["wordpress"],
    img: "/images/portfolio-img/sohantaxi.png",
    title: "Sohan Tourist Taxi – Taxi, Cab & Travel Booking Website",
    role: "WordPress Developer",
    tech: "WordPress, PHP, Custom Theme, Elementor, Booking Forms",
    link: "https://sohantouristtaxi.com/",
    description:
      "I developed the complete website for Sohan Tourist Taxi, a trusted travel and taxi service provider offering reliable, safe, and affordable transportation across India. Built with WordPress & Elementor, the platform features a clean and user-friendly UI focused on taxi booking with a fully functional online booking form including fields for full name, phone number, pickup & drop address, date, passengers, and vehicle type. The website includes responsive page layouts for Home, About, Services, and Contact, quick-call buttons for direct booking, service sections for city rides and outstation trips, fleet display showcasing cars, SUVs, and tourist vehicles, contact & call-to-action zones with booking buttons and contact numbers, and comprehensive About Us section highlighting company mission and travel philosophy. The site is fully responsive, SEO-friendly, optimized for fast performance, and includes an editable content management system.",
  },
  {
    id: 20,
    category: ["wordpress"],
    img: "/images/portfolio-img/1ss.png",
    title: "1SS Health Care – Medical Equipment E-Commerce Website",
    role: "WordPress E-commerce Developer",
    tech: "WordPress, WooCommerce, PHP, Elementor, Custom Product Filters",
    link: "https://1sseyeequipments.com/",
    description:
      "I developed a complete medical equipment e-commerce platform for 1SS Health Care, a company specializing in ophthalmic, sterilization, and surgical solutions. Built with WordPress + WooCommerce and Elementor, the website helps doctors, clinics, and hospitals easily browse, compare, and purchase medical devices and consumables online. The platform features structured product categories (Sterilization Solutions, Sterilization Consumables, OPD Solutions, Operation Theatre, Camera Attachments, Other Medical Products), custom layouts for home page, product listing, single product pages, cart & checkout, secure payment gateway integration, product variations with size/quantity range, add-to-cart & select-options system, wishlist and quick-view options, New Arrivals and Latest Product sections, email notifications for orders & inquiries, inventory handling and shipping options, and mobile-friendly UI with fast load times. The site includes comprehensive product catalog with pricing, variants, stock control, and professional hospital-grade design.",
  },
  {
    id: 21,
    category: ["wordpress"],
    img: "/images/portfolio-img/policyplace.png",
    title: "PolicyPlace – Insurance Advisor Website",
    role: "WordPress Developer",
    tech: "WordPress, Elementor, Custom PHP, Form Plugins, SEO Optimization",
    link: "https://policyplace.ca/",
    description:
      "I developed a fully functional, professional, and conversion-focused website for PolicyPlace, a Canadian insurance advisory firm providing Life Insurance, Travel Insurance, Super Visa Insurance, Investments, and financial planning services. Built with WordPress + Elementor, the website features structured navigation (Home, About, Insurance, Super Visa Insurance, Travel Insurance, Investment, Contact Us, Become Advisor), professional hero sliders with insurance highlights, high-trust sections for Life Insurance, Travel Insurance & Investment Plans, custom lead forms for appointment booking, Become Advisor, and contact queries, integrated WhatsApp & phone call CTA buttons, secure form submissions with email notifications, Instagram feed and YouTube integration, client reviews section, service-specific pages with clean layouts, step-by-step insurance process (4-step system), investment solutions section (TFSA, RRSP, RESP, FHSA), and comprehensive footer with complete navigation. The site is optimized for high conversions, credibility, mobile responsiveness, fast loading performance, and SEO optimization.",
  },
  {
    id: 22,
    category: ["wordpress"],
    img: "/images/portfolio-img/etherealhotel.png",
    title: "Ethereal Hotels – Hotel Booking & Travel Platform",
    role: "WordPress Developer",
    tech: "WordPress, Elementor, Custom Booking System, Payment Integration",
    link: "https://etherealhotels.com/demo/",
    description:
      "I developed a comprehensive travel and hotel booking platform for Ethereal Hotels, a trusted travel company offering hotel bookings, flight bookings, holiday packages, visa assistance, corporate travel, and event management services across India. Built with WordPress and Elementor, the website features wide hotel availability across India with easy online booking system, best price guarantee, reliable customer support, and tailored solutions for corporate & group travelers. The platform includes services for Hotel Booking (Pan India), Flight Booking, Conference & Meeting Planning, Events & Exhibitions, Visa Assistance, and Transportation & Car Rentals. The website showcases international tour packages (Dubai, Sydney, Maldives) and domestic tour packages (Manali, Kerala Backwaters, Jaipur) with detailed descriptions, ratings, and booking options. The site includes milestone moments section, customer reviews/testimonials, about company section, comprehensive service pages, and complete contact information with multiple contact numbers and email addresses. The platform is fully responsive, optimized for conversions, and includes easy booking management system.",
  },
  {
    id: 23,
    category: ["laravel"],
    img: "/images/portfolio-img/Youngseitar.png",
    title: "Young SIETAR Concept Site",
    role: "Full-Stack Developer",
    tech: "Laravel (PHP), MySQL/PostgreSQL, Sass (SCSS), JavaScript/Vue.js, Eloquent ORM",
    link: "https://demo.youngsietar.org/",
    description:
      "I developed a professional website for Young SIETAR, a non-profit organization focused on building bridges for a new generation of interculturalists. Built with Laravel (PHP) backend framework using Eloquent ORM for database interactions, the platform features a fully responsive design styled with Sass (SCSS) for modular and maintainable CSS. The website includes a dynamic home page with hero section highlighting the organization's mission, quick links for upcoming events, contribute/support us, and become a member sections. The site features an About Us page with mission & vision, value proposition highlighting four core values (enthusiasm, creativity, new ideas, knowledge sharing), dynamic Board Members section with CRUD functionality managed through Laravel admin panel, Events & Blog content management system for upcoming and past events, Contact & Support form with CSRF protection and email integration, and Support Us page for sponsors and contributors. The Sass implementation includes modular styling with variables, mixins, layout, and component files, creating a clean, professional, and accessible design that reflects the organization's dynamic and intercultural nature.",
  },
];
