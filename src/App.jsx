
import { useState } from "react";
import "./App.css";
import awaisPhoto from "./assets/images/awais-profile.jpeg";

import certificate1 from "./assets/images/certificate-1.webp";
import certificate2 from "./assets/images/certificate-2.webp";
import fiverrReviews from "./assets/images/fiverr-reviews.webp";
import testimonial1 from "./assets/images/testimonial-1.webp";
import socialWork from "./assets/images/social-work.webp";

const socialLinks = {
  facebook: "https://www.facebook.com/share/14wbEwNSEwx/?mibextid=wwXIfr",
  instagram: "https://www.instagram.com/awais.naru",
  fiverr: "https://www.fiverr.com/s/1EbKPlK",
};

const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Digital Humanities", "humanities"],
  ["Services", "services"],
  ["Portfolio", "portfolio"],
  ["Writing", "writing"],
  ["Experience", "experience"],
  ["Certificates", "certificates"],
  ["Reviews", "reviews"],
  ["Social Work", "social-work"],
  ["Contact", "contact"],
];

const services = [
  {
    number: "01",
    icon: "◈",
    title: "Social Media Management",
    description:
      "Managing social media accounts, maintaining brand presence and developing consistent content strategies.",
    tags: ["Account Management", "Content Planning"],
  },
  {
    number: "02",
    icon: "↗",
    title: "Social Media Promotion",
    description:
      "Promoting social profiles and digital content to help brands improve their online visibility.",
    tags: ["Instagram", "Facebook", "X Promotion"],
  },
  {
    number: "03",
    icon: "✎",
    title: "Content Writing",
    description:
      "Creating clear, engaging and audience-focused written content for digital platforms.",
    tags: ["Articles", "Digital Content"],
  },
  {
    number: "04",
    icon: "♙",
    title: "Profile Optimization",
    description:
      "Improving social media profiles with professional presentation, clear information and consistent branding.",
    tags: ["Profile Branding", "Social Profiles"],
  },
  {
    number: "05",
    icon: "◎",
    title: "Digital Marketing",
    description:
      "Discussing digital marketing approaches and practical strategies for online growth.",
    tags: ["Digital Strategy", "Consultation"],
  },
  {
    number: "06",
    icon: "▣",
    title: "Web Design",
    description:
      "Creating modern and visually appealing web experiences for personal and professional needs.",
    tags: ["Web Design", "Responsive Layouts"],
  },
];

const expertise = [
  "Digital Humanities",
  "Content Writing",
  "Web Design",
  "Digital Research",
  "Social Media Marketing",
  "Literary Analysis",
  "Digital Communication",
  "Creative Writing",
];

const certificates = [
  {
    image: certificate1,
    title: "X & Instagram Account Management",
    description: "Certified Account Management and Growth Specialist",
  },
  {
    image: certificate2,
    title: "Internship Certificate",
    description: "Office of the Assistant Commissioner, Darya Khan",
  },
];

function Arrow() {
  return <span className="arrow">↗</span>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* NAVBAR */}
      <header className="site-header">
        <nav className="navbar">
          <a href="#home" className="brand" onClick={closeMenu}>
            <span className="brand-logo">AR.</span>
            <span className="brand-info">
              <strong>Muhammad Awais Raza</strong>
              <small>Digital Humanities · Media · Creativity</small>
            </span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
            {navigation.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={closeMenu}>
                {label}
              </a>
            ))}
            <a
              className="nav-hire"
              href="#contact"
              onClick={closeMenu}
            >
              Hire Me <Arrow />
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero-section" id="home">
          <div className="hero-background-shape"></div>

          <div className="hero-grid">
            <div className="hero-content">
              <p className="eyebrow">
                <span className="gold-line"></span>
                EXPLORING THE INTERSECTION OF
              </p>

              <p className="hero-kicker">
                LITERATURE, TECHNOLOGY, AND DIGITAL MEDIA.
              </p>

              <h1>
                Muhammad Awais <span>Raza</span>
              </h1>

              <h2>
                BS English with Digital Humanities Specialization
                <span> | NUML, Islamabad</span>
              </h2>

              <p className="hero-description">
                A Digital Humanities student, content creator, and
                digital media professional, passionate about
                literature, research, and the power of digital
                storytelling.
              </p>

              <div className="hero-actions">
                <a href="#portfolio" className="button button-gold">
                  ▣ Explore My Work <Arrow />
                </a>
                <a href="#contact" className="button button-outline">
                  ✉ Contact Me
                </a>
              </div>

              <div className="hero-highlights">
                <div>
                  <span>♜</span>
                  <p>NUML<br />Islamabad</p>
                </div>
                <div>
                  <span>▤</span>
                  <p>Digital<br />Humanities</p>
                </div>
                <div>
                  <span>★</span>
                  <p>Creative Projects<br />& Publications</p>
                </div>
                <div>
                  <span>▣</span>
                  <p>Digital Media<br />Services</p>
                </div>
              </div>

              <div className="hero-socials">
                <a href={socialLinks.facebook} target="_blank" rel="noreferrer">
                  Facebook <Arrow />
                </a>
                <a href={socialLinks.instagram} target="_blank" rel="noreferrer">
                  Instagram <Arrow />
                </a>
                <a href={socialLinks.fiverr} target="_blank" rel="noreferrer">
                  Fiverr <Arrow />
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-photo-bg"></div>
              <div className="hero-photo-frame">
                <img
                  src={awaisPhoto}
                  alt="Muhammad Awais Raza"
                  className="hero-photo"
                />
              </div>

              <div className="hero-quote">
                <span>“</span>
                Literature inspires.
                <br />
                Technology empowers.
              </div>

              <div className="hero-photo-label">
                <span>PERSONAL PROFILE</span>
                <span>PAKISTAN</span>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED WORK + SERVICES */}
        <section className="home-overview section-container">
          <div className="overview-project">
            <div className="section-mini-heading">
              <h3>Featured Projects</h3>
              <a href="#portfolio">View All <Arrow /></a>
            </div>

            <div className="featured-project-card">
              <div className="project-art">
                <span className="project-number">01 / CREATIVE WORK</span>
                <div>
                  <span className="project-icon">▤</span>
                  <h4>Digital Literature</h4>
                  <p>Research · Creativity · Storytelling</p>
                  <a href="#portfolio">Explore Work <Arrow /></a>
                </div>
              </div>
            </div>
          </div>

          <div className="overview-disciplines">
            <h3>Areas of Interest</h3>
            {[
              "Digital Literature",
              "Web Design",
              "Digital Research",
              "Literary Studies",
              "Digital Archives",
              "Digital Storytelling",
            ].map((item, index) => (
              <p key={item}>
                <span>{["▤", "▣", "⌕", "✎", "▧", "◇"][index]}</span>
                {item}
              </p>
            ))}
          </div>

          <div className="overview-services">
            <h3>Digital Media Services</h3>
            <p>Creative digital solutions for individuals and businesses.</p>
            <div className="service-quick-grid">
              <span>◈ Social Media Management</span>
              <span>↗ Digital Promotion</span>
              <span>✎ Content Writing</span>
              <span>◇ Social Media Strategy</span>
              <span>♙ Profile Optimization</span>
              <span>▣ Web Design</span>
            </div>
            <a href="#services" className="button button-gold">
              Explore Services <Arrow />
            </a>
          </div>

          <a href="#contact" className="overview-contact">
            <span>LET'S CONNECT</span>
            <h3>Get in Touch</h3>
            <p>Have a project in mind? Let's discuss your ideas.</p>
            <strong>Contact Me <Arrow /></strong>
          </a>
        </section>

        {/* ABOUT */}
        <section className="about-section section-padding" id="about">
          <div className="section-heading">
            <span className="eyebrow">GET TO KNOW ME</span>
            <h2>Beyond the Digital <em>Surface.</em></h2>
            <p>
              A little introduction to my academic journey, interests
              and professional direction.
            </p>
          </div>

          <div className="about-grid">
            <div className="about-copy">
              <span className="small-gold-label">
                HELLO, I'M MUHAMMAD AWAIS RAZA
              </span>
              <h3>
                An academically driven mind with a passion for
                digital creativity.
              </h3>
              <p>
                I am pursuing a BS in English with a specialization
                in Digital Humanities at the National University of
                Modern Languages (NUML), Islamabad.
              </p>
              <p>
                My academic interests include literature, literary
                studies, digital research and the relationship
                between technology and humanities. Alongside my
                studies, I am interested in web design, content
                writing and social media marketing.
              </p>
              <p>
                I enjoy exploring how creative ideas, thoughtful
                communication and digital tools can come together
                to create meaningful online experiences.
              </p>
              <a href="#contact" className="button button-dark">
                Let's Connect <Arrow />
              </a>
            </div>

            <div className="about-side">
              <div className="education-card">
                <span className="education-icon">♜</span>
                <small>ACADEMIC BACKGROUND</small>
                <h3>BS English</h3>
                <p>Digital Humanities Specialization</p>
                <div className="education-divider"></div>
                <strong>National University of Modern Languages</strong>
                <p>Islamabad, Pakistan</p>
                <span className="education-tag">Undergraduate</span>
              </div>

              <div className="interests-card">
                <h3>MY INTERESTS</h3>
                {[
                  ["▤", "Literature & Writing", "Exploring literature, critical thinking and creative writing."],
                  ["◎", "Digital Humanities", "Connecting humanities, research and modern technology."],
                  ["✧", "Digital Media", "Creating digital content and exploring online communication."],
                ].map(([icon, title, description]) => (
                  <div className="interest-item" key={title}>
                    <span>{icon}</span>
                    <div>
                      <h4>{title}</h4>
                      <p>{description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* DIGITAL HUMANITIES */}
        <section className="humanities-section section-padding" id="humanities">
          <div className="section-heading">
            <span className="eyebrow">ACADEMIC INTERESTS</span>
            <h2>Exploring <em>Digital Humanities.</em></h2>
            <p>
              Bringing literature, culture, research and digital
              technology together.
            </p>
          </div>

          <div className="humanities-grid">
            {[
              ["01", "Digital Literature", "Exploring literature through digital platforms and new forms of storytelling."],
              ["02", "Literary Studies", "Reading, interpreting and critically examining literary works."],
              ["03", "Digital Research", "Using digital tools to explore information, ideas and cultural materials."],
              ["04", "Digital Archives", "Understanding how digital platforms preserve and present knowledge."],
            ].map(([number, title, description]) => (
              <article className="humanity-card" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <a href="#contact">Learn More <Arrow /></a>
              </article>
            ))}
          </div>
        </section>

        {/* SERVICES */}
        <section className="services-section section-padding" id="services">
          <div className="section-heading">
            <span className="eyebrow">WHAT I CAN DO FOR YOU</span>
            <h2>Turning Ideas Into <em>Digital Impact.</em></h2>
            <p>
              Creative and digital services designed to help
              individuals and businesses build a stronger presence
              in the digital world.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-icon">{service.icon}</div>
                <span className="service-number">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="service-tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <a href="#contact">Discuss This Service <Arrow /></a>
              </article>
            ))}
          </div>
        </section>

        {/* PORTFOLIO */}
        <section className="portfolio-section section-padding" id="portfolio">
          <div className="section-heading">
            <span className="eyebrow">SELECTED WORK</span>
            <h2>Creative Work & <em>Portfolio.</em></h2>
            <p>
              A space for academic, creative and digital projects.
              Featured work will be added as projects are confirmed.
            </p>
          </div>

          <div className="portfolio-grid">
            <article className="portfolio-card portfolio-card-large">
              <div className="portfolio-art art-literature">
                <span>01 / LITERATURE</span>
                <strong>Digital Literature</strong>
              </div>
              <div className="portfolio-card-info">
                <div>
                  <h3>Literature & Storytelling</h3>
                  <p>Academic and creative exploration</p>
                </div>
                <span>01</span>
              </div>
            </article>

            <article className="portfolio-card">
              <div className="portfolio-art art-research">
                <span>02 / RESEARCH</span>
                <strong>Digital Research</strong>
              </div>
              <div className="portfolio-card-info">
                <div>
                  <h3>Research & Analysis</h3>
                  <p>Digital Humanities</p>
                </div>
                <span>02</span>
              </div>
            </article>

            <article className="portfolio-card">
              <div className="portfolio-art art-media">
                <span>03 / MEDIA</span>
                <strong>Digital Media</strong>
              </div>
              <div className="portfolio-card-info">
                <div>
                  <h3>Creative Communication</h3>
                  <p>Digital Media & Content</p>
                </div>
                <span>03</span>
              </div>
            </article>
          </div>

          <p className="portfolio-note">
            Note: These are portfolio categories, not claims of completed client projects.
          </p>
        </section>

        {/* WRITING */}
        <section className="writing-section section-padding" id="writing">
          <div className="section-heading">
            <span className="eyebrow">THOUGHTS & IDEAS</span>
            <h2>Writing & <em>Publications.</em></h2>
            <p>
              Articles, academic writing and creative work will be
              showcased here.
            </p>
          </div>

          <div className="writing-grid">
            {[
              ["01", "Literature & Critical Thinking", "Literary exploration and academic interests."],
              ["02", "Digital Humanities", "Ideas at the intersection of culture and technology."],
              ["03", "Content & Creative Writing", "Digital communication and creative expression."],
            ].map(([number, title, description]) => (
              <article className="writing-card" key={number}>
                <span className="writing-number">{number}</span>
                <div className="writing-decoration">✎</div>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="coming-soon">CONTENT TO BE ADDED</span>
              </article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="experience-section section-padding" id="experience">
          <div className="section-heading">
            <span className="eyebrow">PROFESSIONAL JOURNEY</span>
            <h2>Experience & <em>Growth.</em></h2>
            <p>
              Professional roles and responsibilities will be
              presented here after confirmation.
            </p>
          </div>

          <div className="experience-panel">
            <div className="experience-marker">✦</div>
            <div>
              <span className="small-gold-label">PROFESSIONAL EXPERIENCE</span>
              <h3>Experience details coming soon</h3>
              <p>
                Professional associations, job positions, freelance
                work and responsibilities will be added after
                receiving verified information.
              </p>
            </div>
            <span className="experience-status">DETAILS PENDING</span>
          </div>
        </section>

        {/* CERTIFICATES */}
        <section className="certificates-section section-padding" id="certificates">
          <div className="section-heading">
            <span className="eyebrow">ACHIEVEMENTS & RECOGNITION</span>
            <h2>Certificates & <em>Achievements.</em></h2>
            <p>
              Professional learning, certifications and practical experience.
            </p>
          </div>

          <div className="certificates-grid">
            {certificates.map((certificate, index) => (
              <article className="certificate-card" key={certificate.title}>
                <button
                  type="button"
                  className="certificate-image-button"
                  onClick={() => setSelectedCertificate(certificate)}
                >
                  <img src={certificate.image} alt={certificate.title} />
                  <span>View Certificate ↗</span>
                </button>

                <div className="certificate-info">
                  <small>CERTIFICATE 0{index + 1}</small>
                  <h3>{certificate.title}</h3>
                  <p>{certificate.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CLIENT REVIEWS */}
        <section className="reviews-section section-padding" id="reviews">
          <div className="section-heading">
            <span className="eyebrow">CLIENT FEEDBACK</span>
            <h2>Words That <em>Build Trust.</em></h2>
            <p>Feedback and reviews shared by clients.</p>
          </div>

          <div className="reviews-grid">
            <article className="review-card">
              <div className="review-top">
                <strong>Fiverr Client Reviews</strong>
                <span>★★★★★</span>
              </div>
              <img
                className="review-screenshot"
                src={fiverrReviews}
                alt="Fiverr client reviews screenshot"
                loading="lazy"
              />
              <small>FIVERR REVIEW SCREENSHOT</small>
            </article>

            <article className="review-card">
              <div className="review-top">
                <strong>X / Twitter Testimonial</strong>
                <span>★★★★★</span>
              </div>
              <img
                className="review-screenshot"
                src={testimonial1}
                alt="Client testimonial screenshot from X"
                loading="lazy"
              />
              <small>CLIENT TESTIMONIAL</small>
            </article>
          </div>
        </section>

        {/* SOCIAL MEDIA WORK */}
        <section className="social-work-section section-padding" id="social-work">
          <div className="section-heading">
            <span className="eyebrow">DIGITAL MEDIA SHOWCASE</span>
            <h2>Social Media <em>Highlights.</em></h2>
            <p>
              A selection of social media content and digital work samples.
            </p>
          </div>

          <div className="social-work-grid">
            <article className="social-work-card">
              <img
                src={socialWork}
                alt="Social media work sample"
                loading="lazy"
              />
              <div>
                <small>01 / SOCIAL MEDIA</small>
                <h3>Content & Engagement</h3>
                <p>
                  A sample of digital content and social media work.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* SKILLS */}
        <section className="skills-section section-padding" id="skills">
          <div className="skills-grid">
            <div>
              <span className="eyebrow">MY EXPERTISE</span>
              <h2>Skills & <em>Knowledge.</em></h2>
              <p>
                Areas of academic interest and professional focus.
                Specific proficiency levels can be added after
                confirmation.
              </p>
            </div>
            <div className="skills-tags">
              {expertise.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section section-padding" id="contact">
          <div className="contact-box">
            <div>
              <span className="eyebrow">LET'S START A CONVERSATION</span>
              <h2>Have an idea? Let's make it <em>meaningful.</em></h2>
              <p>
                For collaborations, digital media services,
                content writing and professional inquiries,
                feel free to connect.
              </p>
            </div>
            <div className="contact-actions">
              <a href={socialLinks.facebook} target="_blank" rel="noreferrer">
                Facebook <Arrow />
              </a>
              <a href={socialLinks.instagram} target="_blank" rel="noreferrer">
                Instagram <Arrow />
              </a>
              <a href={socialLinks.fiverr} target="_blank" rel="noreferrer">
                Fiverr <Arrow />
              </a>
            </div>
          </div>
        </section>

        {/* CERTIFICATE PREVIEW MODAL */}
        {selectedCertificate && (
          <div
            className="certificate-modal"
            onClick={() => setSelectedCertificate(null)}
            role="presentation"
          >
            <button
              type="button"
              className="certificate-modal-close"
              onClick={() => setSelectedCertificate(null)}
              aria-label="Close certificate"
            >
              ✕
            </button>

            <img
              src={selectedCertificate.image}
              alt={selectedCertificate.title}
              onClick={(event) => event.stopPropagation()}
            />
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <a href="#home" className="footer-brand">AR.</a>
        <p>Muhammad Awais Raza · Digital Humanities · Media · Creativity</p>
        <a href="#home">Back to top ↑</a>
        <small>
          © {new Date().getFullYear()} Muhammad Awais Raza. All rights reserved.
        </small>
      </footer>
    </>
  );
}

export default App;
