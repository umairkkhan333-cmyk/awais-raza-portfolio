
import {
  GraduationCap,
  BookOpen,
  Globe,
  Lightbulb,
  ArrowUpRight,
} from "lucide-react";

function About() {
  const interests = [
    {
      icon: <BookOpen size={21} />,
      title: "Literature & Writing",
      description:
        "Exploring literature, critical thinking and creative writing.",
    },
    {
      icon: <Globe size={21} />,
      title: "Digital Humanities",
      description:
        "Connecting humanities, research and modern technology.",
    },
    {
      icon: <Lightbulb size={21} />,
      title: "Digital Media",
      description:
        "Creating digital content and exploring online communication.",
    },
  ];

  return (
    <section className="about-section" id="about">

      <div className="about-container">

        <div className="about-heading">
          <span className="section-label">
            GET TO KNOW ME
          </span>

          <h2>
            Beyond the Digital
            <br />
            <span>Surface.</span>
          </h2>

          <p>
            A little introduction to my academic journey,
            interests and professional direction.
          </p>
        </div>

        <div className="about-grid">

          <div className="about-content">

            <span className="about-small-label">
              HELLO, I'M MUHAMMAD AWAIS RAZA
            </span>

            <h3>
              An academically driven mind with a passion
              for digital creativity.
            </h3>

            <p>
              I am an undergraduate student at the
              National University of Modern Languages
              (NUML), Islamabad, pursuing a BS in English
              with a specialization in Digital Humanities.
            </p>

            <p>
              My academic interests include literature,
              literary studies, digital research and the
              relationship between technology and humanities.
              Alongside my studies, I am interested in
              web design, content writing and social
              media marketing.
            </p>

            <p>
              I enjoy exploring how creative ideas,
              thoughtful communication and digital tools
              can come together to create meaningful
              online experiences.
            </p>

            <a href="#contact" className="about-button">
              Let's Connect <ArrowUpRight size={16} />
            </a>

          </div>

          <div className="about-sidebar">

            <div className="education-card">

              <GraduationCap size={27} />

              <span>ACADEMIC BACKGROUND</span>

              <h3>BS English</h3>

              <p className="education-specialization">
                Digital Humanities Specialization
              </p>

              <div className="education-divider"></div>

              <strong>
                National University of Modern Languages
              </strong>

              <p>Islamabad, Pakistan</p>

              <small>Undergraduate · Final Year</small>

            </div>

            <div className="interests-card">

              <h4>MY INTERESTS</h4>

              {interests.map((item) => (
                <div className="interest-item" key={item.title}>

                  <div className="interest-icon">
                    {item.icon}
                  </div>

                  <div>
                    <h5>{item.title}</h5>
                    <p>{item.description}</p>
                  </div>

                </div>
              ))}

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
