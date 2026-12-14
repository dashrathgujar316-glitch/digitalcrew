import { useEffect, useState } from "react";
import "./App.css";
import { supabase } from "./supabase";

function App() {
  const [projects, setProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [projectError, setProjectError] = useState("");

  useEffect(() => {
    async function fetchProjects() {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Projects fetch error:", error.message);
        setProjectError("Projects load nahi ho paaye. Please try again later.");
      } else {
        setProjects(data || []);
      }

      setLoadingProjects(false);
    }

    fetchProjects();
  }, []);

  return (
    <div className="website">
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">
          Digital<span>Crew.</span>
        </h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
        </div>

        <a href="#contact" className="nav-btn">
          Let's Talk ↗
        </a>
      </nav>

      {/* Hero */}
      <section className="hero" id="home">
        <p className="tag">DIGITAL AGENCY & SAAS STUDIO</p>

        <h1>
          We Build Digital
          <br />
          <span>Experiences</span>
          <br />
          That Matter.
        </h1>

        <p className="hero-text">
          We help businesses grow with modern websites,
          intelligent AI solutions and powerful digital products.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            Explore Our Work ↗
          </a>
          <a href="#contact" className="secondary-btn">
            Contact Us
          </a>
        </div>

        <div className="hero-bottom">
          <span>CREATIVE THINKING</span>
          <span>SMART TECHNOLOGY</span>
          <span>DIGITAL GROWTH</span>
        </div>
      </section>

      {/* Services */}
      <section className="section" id="services">
        <p className="tag">WHAT WE DO</p>
        <h2>
          Our <span>Services</span>
        </h2>
        <p className="section-text">
          Everything you need to build and grow your digital presence.
        </p>

        <div className="card-grid">
          <div className="service-card">
            <h3>01 / Web Development</h3>
            <p>Modern, responsive and professional websites for businesses.</p>
          </div>

          <div className="service-card">
            <h3>02 / AI Automation</h3>
            <p>Smart AI chatbots and automation to simplify business operations.</p>
          </div>

          <div className="service-card">
            <h3>03 / SaaS Products</h3>
            <p>Powerful software products designed to solve real problems.</p>
          </div>

          <div className="service-card">
            <h3>04 / E-commerce</h3>
            <p>Online stores that deliver smooth shopping experiences.</p>
          </div>

          <div className="service-card">
            <h3>05 / Digital Marketing</h3>
            <p>Creative digital strategies to improve online visibility.</p>
          </div>

          <div className="service-card">
            <h3>06 / UI & UX Design</h3>
            <p>Clean and user-friendly designs for digital experiences.</p>
          </div>
        </div>
      </section>

      {/* Dynamic Projects */}
      <section className="section projects" id="projects">
        <p className="tag">OUR SELECTED WORK</p>

        <h2>
          Ideas. Design. <span>Impact.</span>
        </h2>

        <p className="section-text">
          We turn ambitious ideas into powerful digital experiences.
        </p>

        {loadingProjects && (
          <p className="section-text">Loading projects...</p>
        )}

        {projectError && (
          <p className="section-text">{projectError}</p>
        )}

        {!loadingProjects && !projectError && projects.length === 0 && (
          <div className="service-card">
            <h3>Projects Coming Soon</h3>
            <p>
              We are working on exciting digital experiences.
              Check back soon!
            </p>
          </div>
        )}

        {!loadingProjects && !projectError && projects.length > 0 && (
          <div className="portfolio-grid">
            {projects.map((project, index) => (
              <div className="portfolio-card" key={project.id}>
                <div className="portfolio-top">
                  <span>
                    {String(index + 1).padStart(2, "0")} / PROJECT
                  </span>
                  <span>↗</span>
                </div>

                <div className="portfolio-preview">
                  {project.image_url ? (
                    <img
                      src={project.image_url}
                      alt={project.title}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    <div className="ai-preview">
                      <div className="ai-orb">✦</div>
                      <h2>
                        DIGITAL<span>PROJECT</span>
                      </h2>
                      <p>BUILT BY DIGITALCREW</p>
                    </div>
                  )}
                </div>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                {project.technologies?.length > 0 && (
                  <div className="project-tags">
                    {project.technologies.map((technology, techIndex) => (
                      <span key={techIndex}>{technology}</span>
                    ))}
                  </div>
                )}

                <div className="hero-buttons">
                  {project.live_url && (
                    <a
                      href={project.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="primary-btn"
                    >
                      Live Preview ↗
                    </a>
                  )}

                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="secondary-btn"
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Products */}
      <section className="section" id="products">
        <p className="tag">BUILDING THE FUTURE</p>

        <h2>
          Our <span>Products</span>
        </h2>

        <p className="section-text">
          We believe in building useful technology that solves real problems.
        </p>

        <div className="product-box">
          <div>
            <p className="tag">OUR PRODUCT VISION</p>
            <h3>Software that makes business simpler.</h3>
            <p>
              DigitalCrew is working towards creating practical SaaS
              products and AI-powered tools for businesses.
            </p>
          </div>

          <div className="product-icon">✦</div>
        </div>
      </section>

      {/* About */}
      <section className="section about" id="about">
        <p className="tag">ABOUT DIGITALCREW</p>

        <h2>
          We Turn Ideas Into
          <br />
          <span>Digital Reality.</span>
        </h2>

        <p className="section-text">
          DigitalCrew is a digital agency and SaaS product studio
          focused on helping businesses grow through technology,
          creative design and intelligent automation.
        </p>

        <div className="about-grid">
          <div className="about-main">
            <p className="tag">OUR MISSION</p>
            <h3>Making technology work for everyone.</h3>
            <p>
              Our mission is to build useful digital solutions that
              help businesses save time, improve their operations
              and create better customer experiences.
            </p>
          </div>

          <div className="about-stats">
            <div className="about-item">
              <span>01</span>
              <h3>Creative Thinking</h3>
              <p>We approach every challenge with fresh ideas.</p>
            </div>

            <div className="about-item">
              <span>02</span>
              <h3>Smart Technology</h3>
              <p>We use modern tools to build practical solutions.</p>
            </div>

            <div className="about-item">
              <span>03</span>
              <h3>Growth Focused</h3>
              <p>We create with real business goals in mind.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <footer className="footer" id="contact">
        <p className="tag">LET'S WORK TOGETHER</p>

        <h2>
          Have an idea? Let's <span>build it.</span>
        </h2>

        <p>Tell us about your project. We'd love to hear from you.</p>

        <a
          href="https://wa.me/919301781535?text=Hello%20DigitalCrew!%20I%20want%20to%20discuss%20a%20project."
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-btn"
        >
          Chat on WhatsApp ↗
        </a>

        <div className="footer-bottom">
          <h3>
            Digital<span>Crew.</span>
          </h3>

          <p>© 2026 DigitalCrew. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;