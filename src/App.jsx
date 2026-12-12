
import "./App.css";

function App() {
  return (
    <div className="website">
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Digital<span>Crew.</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
        </div>

        <a href="#contact" className="nav-btn">Let's Talk ↗</a>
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
          <a href="#projects" className="primary-btn">Explore Our Work ↗</a>
          <a href="#contact" className="secondary-btn">Contact Us</a>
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
        <h2>Our <span>Services</span></h2>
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

      
{/* Projects */}
<section className="section projects" id="projects">
  <p className="tag">OUR SELECTED WORK</p>
  <h2>Ideas. Design. <span>Impact.</span></h2>
  <p className="section-text">
    We turn ambitious ideas into powerful digital experiences.
  </p>

  <div className="portfolio-grid">

    <div className="portfolio-card gymos">
      <div className="portfolio-top">
        <span>01 / SAAS PRODUCT</span>
        <span>↗</span>
      </div>
      <div className="portfolio-preview">
        <div className="preview-window">
          <div className="preview-header">GYMOS <span>Dashboard</span></div>
          <div className="preview-content">
            <div className="preview-sidebar"></div>
            <div className="preview-main">
              <div className="preview-box"></div>
              <div className="preview-box"></div>
              <div className="preview-box"></div>
            </div>
          </div>
        </div>
      </div>
      <h3>GYMOS — Gym Management</h3>
      <p>A modern SaaS dashboard concept for fitness businesses.</p>
      <div className="project-tags">
        <span>React</span><span>SaaS</span><span>Dashboard</span>
      </div>
    </div>

    <div className="portfolio-card commerce">
      <div className="portfolio-top">
        <span>02 / E-COMMERCE</span>
        <span>↗</span>
      </div>
      <div className="portfolio-preview">
        <div className="commerce-preview">
          <div className="commerce-circle">C.</div>
          <h2>COMMERCE<span>X</span></h2>
          <p>THE FUTURE OF SHOPPING</p>
          <div className="commerce-line"></div>
        </div>
      </div>
      <h3>CommerceX — Online Store</h3>
      <p>A concept online shopping experience with a clean interface.</p>
      <div className="project-tags">
        <span>Web Design</span><span>E-commerce</span>
      </div>
    </div>

    <div className="portfolio-card ai-project">
      <div className="portfolio-top">
        <span>03 / AI AUTOMATION</span>
        <span>↗</span>
      </div>
      <div className="portfolio-preview">
        <div className="ai-preview">
          <div className="ai-orb">✦</div>
          <h2>AI<span>CORE</span></h2>
          <p>INTELLIGENCE FOR BUSINESS</p>
          <div className="ai-status">● SYSTEM ONLINE</div>
        </div>
      </div>
      <h3>AICore — Business Assistant</h3>
      <p>An AI assistant concept to simplify everyday business tasks.</p>
      <div className="project-tags">
        <span>Artificial Intelligence</span><span>Automation</span>
      </div>
    </div>

  </div>
</section>

      <section className="section projects" id="projects">
        <p className="tag">OUR PORTFOLIO</p>
        <h2>Selected <span>Projects</span></h2>
        <p className="section-text">
          A look at the digital experiences we are building.
        </p>

        <div className="card-grid">
          <div className="project-card">
            <div className="project-number">PROJECT 01</div>
            <h3>GYMOS</h3>
            <p>Gym management SaaS concept for modern fitness businesses.</p>
            <span>React / SaaS / Dashboard</span>
          </div>

          <div className="project-card">
            <div className="project-number">PROJECT 02</div>
            <h3>CommerceX</h3>
            <p>Concept e-commerce experience with a modern shopping interface.</p>
            <span>Web Design / E-commerce</span>
          </div>

          <div className="project-card">
            <div className="project-number">PROJECT 03</div>
            <h3>AI Assistant</h3>
            <p>A concept AI assistant designed to help businesses automate tasks.</p>
            <span>AI / Automation</span>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="section" id="products">
        <p className="tag">BUILDING THE FUTURE</p>
        <h2>Our <span>Products</span></h2>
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

      <section className="section about" id="about">
        <p className="tag">WHO WE ARE</p>
        <h2>Ideas into <span>Reality.</span></h2>
        <p className="section-text">
          DigitalCrew is a digital agency and product studio focused on
          web development, AI automation and SaaS innovation.
          Our mission is to help businesses use technology to grow.
        </p>
      </section>

      
{/* Contact */}
<footer className="footer" id="contact">
  <p className="tag">LET'S WORK TOGETHER</p>
  <h2>Have an idea? Let's <span>build it.</span></h2>
  <p>Tell us about your project. We'd love to hear from you.</p>

  <form className="contact-form" onSubmit={(e) => {
    e.preventDefault();
    alert("Thank you! Your message has been submitted.");
    e.target.reset();
  }}>
    <div className="form-row">
      <input type="text" placeholder="Your Name" required />
      <input type="email" placeholder="Your Email" required />
    </div>

    <input type="text" placeholder="Company / Business Name" />

    <select required defaultValue="">
      <option value="" disabled>Select a Service</option>
      <option>Website Development</option>
      <option>AI Automation</option>
      <option>SaaS Development</option>
      <option>E-commerce</option>
      <option>Digital Marketing</option>
      <option>Other</option>
    </select>

    <textarea placeholder="Tell us about your project..." rows="5" required />

    <button type="submit" className="primary-btn">
      Send Message ↗
    </button>
  </form>

  <div className="footer-bottom">
    <h3>Digital<span>Crew.</span></h3>
    <p>© 2026 DigitalCrew. All rights reserved.</p>
  </div>
</footer>

      <footer className="footer" id="contact">
        <p className="tag">HAVE A PROJECT IN MIND?</p>
        <h2>Let's build something <span>great.</span></h2>
        <p>Have an idea? Let's talk about it.</p>
        <a href="mailto:hello@digitalcrew.in" className="primary-btn">
        <a href="mailto:hello@digitalcrew.in" className="primary-btn">
  Get In Touch ↗
</a>

<a
  href="https://wa.me/919301781535?text=Hello%20DigitalCrew!%20I%20want%20to%20discuss%20a%20project."
  target="_blank"
  rel="noopener noreferrer"
  className="whatsapp-btn"
>
  Chat on WhatsApp ↗
</a>

        </a>

        <div className="footer-bottom">
          <h3>Digital<span>Crew.</span></h3>
          <p>© 2026 DigitalCrew. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
