import "./hero.css";
import awaisPhoto from "../assets/images/awais-profile.jpeg";

function Hero() {
  return (
    <section className="aw-hero" id="home">
      <div className="aw-hero-bg"></div>
      <div className="aw-hero-overlay"></div>

      <div className="aw-hero-container">

        <div className="aw-hero-content">
          <span className="aw-eyebrow">
            DIGITAL MEDIA PROFESSIONAL
          </span>

          <p className="aw-university">
            NATIONAL UNIVERSITY OF MODERN LANGUAGES
            <br />
            ISLAMABAD, PAKISTAN
          </p>

          <h1>
            Muhammad <span>Awais Raza</span>
          </h1>

          <h2>
            Creativity, Strategy
            <br />
            & Digital Communication.
          </h2>

          <p className="aw-description">
            A Digital Humanities student, content creator,
            and digital media professional passionate about
            literature, research, and the power of digital
            storytelling.
          </p>

          <div className="aw-hero-buttons">
            <a href="#services" className="aw-btn-primary">
              Explore My Services →
            </a>

            <a href="#contact" className="aw-btn-outline">
              Contact Me →
            </a>
          </div>

          <div className="aw-social-links">
            <a href="https://www.facebook.com/share/14wbEwNSEwx/?mibextid=wwXIfr"
              target="_blank" rel="noreferrer">
              Facebook ↗
            </a>

            <a href="https://www.instagram.com/awais.naru"
              target="_blank" rel="noreferrer">
              Instagram ↗
            </a>

            <a href="https://www.fiverr.com/s/1EbKPlK"
              target="_blank" rel="noreferrer">
              Fiverr ↗
            </a>
          </div>
        </div>

        <div className="aw-hero-visual">
          <div className="aw-photo-decoration"></div>

          <img
            src={awaisPhoto}
            alt="Muhammad Awais Raza"
            className="aw-profile-photo"
          />

          <div className="aw-quote-card">
            <span>PROFESSIONAL FOCUS</span>
            <h3>Digital Media</h3>
            <p>Content · Marketing · Research</p>
          </div>

          <div className="aw-photo-label">
            PERSONAL PROFILE · PAKISTAN
          </div>
        </div>

      </div>

      <div className="aw-hero-footer">
        <div>✦ NUML Islamabad</div>
        <div>✦ Digital Humanities</div>
        <div>✦ Creative Projects & Publications</div>
        <div>✦ Digital Media Services</div>
      </div>
    </section>
  );
}

export default Hero;
