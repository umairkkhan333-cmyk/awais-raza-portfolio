
import {
  Share2,
  Megaphone,
  PenTool,
  UserRoundCheck,
  Lightbulb,
  Monitor,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: <Share2 size={25} />,
    title: "Social Media Management",
    description:
      "Managing social media accounts, maintaining brand presence and developing consistent content strategies.",
    tags: ["Account Management", "Content Planning"],
  },
  {
    number: "02",
    icon: <Megaphone size={25} />,
    title: "Social Media Promotion",
    description:
      "Promoting social profiles and digital content to help brands improve their online visibility.",
    tags: ["Instagram", "Facebook", "X Promotion"],
  },
  {
    number: "03",
    icon: <PenTool size={25} />,
    title: "Content Writing",
    description:
      "Creating clear, engaging and audience-focused written content for digital platforms.",
    tags: ["Articles", "Digital Content"],
  },
  {
    number: "04",
    icon: <UserRoundCheck size={25} />,
    title: "Profile Optimization",
    description:
      "Improving social media profiles with professional presentation, clear information and consistent branding.",
    tags: ["Profile Branding", "Social Profiles"],
  },
  {
    number: "05",
    icon: <Lightbulb size={25} />,
    title: "Digital Marketing Consultation",
    description:
      "Discussing digital marketing approaches and practical strategies for online growth.",
    tags: ["Digital Strategy", "Consultation"],
  },
  {
    number: "06",
    icon: <Monitor size={25} />,
    title: "Web Design",
    description:
      "Creating modern and visually appealing web experiences for personal and professional needs.",
    tags: ["Web Design", "Digital Experience"],
  },
];

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="services-container">

        <div className="services-heading">
          <span className="section-label">
            WHAT I CAN DO FOR YOU
          </span>

          <h2>
            Turning Ideas Into
            <br />
            <span>Digital Impact.</span>
          </h2>

          <p>
            Creative and digital services designed to help
            individuals and businesses build a stronger
            presence in the digital world.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>

              <div className="service-top">
                <div className="service-icon">
                  {service.icon}
                </div>

                <span>{service.number}</span>
              </div>

              <h3>{service.title}</h3>

              <p className="service-description">
                {service.description}
              </p>

              <div className="service-tags">
                {service.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <a
                href="#contact"
                className="service-link"
              >
                Discuss This Service
                <ArrowUpRight size={17} />
              </a>

            </article>
          ))}
        </div>

        <div className="services-cta">
          <div>
            <span>HAVE A PROJECT IN MIND?</span>
            <h3>Let's create something meaningful together.</h3>
          </div>

          <a href="#contact">
            Let's Talk <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default Services;
