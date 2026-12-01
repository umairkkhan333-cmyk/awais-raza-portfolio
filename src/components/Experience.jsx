
import {
  BriefcaseBusiness,
  Building2,
  GraduationCap,
  ArrowUpRight,
} from "lucide-react";

const experiences = [
  {
    number: "01",
    organization: "Assistant Commissioner Office",
    role: "Internship",
    location: "Tehsil Darya Khan, District Bhakkar, Pakistan",
    type: "INTERNSHIP",
    icon: <Building2 size={23} />,
    description:
      "Professional internship experience at the Assistant Commissioner Office. Details of responsibilities and achievements will be added after confirmation.",
    skills: ["Administration", "Professional Learning"],
  },
  {
    number: "02",
    organization: "Travelogue",
    role: "Account Manager",
    location: "Pakistan",
    type: "PROFESSIONAL EXPERIENCE",
    icon: <BriefcaseBusiness size={23} />,
    description:
      "Account management experience associated with Travelogue. Specific client management responsibilities and achievements will be added after verification.",
    skills: ["Account Management", "Communication"],
  },
  {
    number: "03",
    organization: "Earth Glory",
    role: "Professional Association",
    location: "Details to be confirmed",
    type: "PROFESSIONAL ASSOCIATION",
    icon: <BriefcaseBusiness size={23} />,
    description:
      "Professional association with Earth Glory. Role and contribution details will be updated after confirmation.",
    skills: ["Digital Media", "Collaboration"],
  },
  {
    number: "04",
    organization: "Snapserenity",
    role: "Professional Association",
    location: "Details to be confirmed",
    type: "PROFESSIONAL ASSOCIATION",
    icon: <GraduationCap size={23} />,
    description:
      "Professional association with Snapserenity. Specific responsibilities and work details will be added after confirmation.",
    skills: ["Creative Work", "Communication"],
  },
];

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">

        <div className="experience-heading">
          <span className="section-label">
            MY PROFESSIONAL JOURNEY
          </span>

          <h2>
            Experience &
            <br />
            <span>Collaborations.</span>
          </h2>

          <p>
            My professional journey through academic,
            organizational and digital work.
          </p>
        </div>

        <div className="experience-list">
          {experiences.map((item) => (
            <article className="experience-card" key={item.number}>

              <div className="experience-number">
                {item.number}
              </div>

              <div className="experience-icon">
                {item.icon}
              </div>

              <div className="experience-details">
                <span className="experience-type">
                  {item.type}
                </span>

                <h3>{item.organization}</h3>

                <h4>{item.role}</h4>

                <p className="experience-location">
                  {item.location}
                </p>

                <p className="experience-description">
                  {item.description}
                </p>

                <div className="experience-skills">
                  {item.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>

              <div className="experience-arrow">
                <ArrowUpRight size={20} />
              </div>

            </article>
          ))}
        </div>

        <div className="experience-note">
          <span>✦</span>
          <p>
            Every experience contributes to continuous
            learning, professional growth and new perspectives.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Experience;
