"use client";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll("nav ul li a");
    const backToTop = document.getElementById("backToTop") as HTMLButtonElement;

    const handleScroll = () => {
      let current = "";
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute("id") || "";
        }
      });

      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
          link.classList.add("active");
        }
      });

      // Show back-to-top button after scrolling 300px
      if (window.scrollY > 300) {
        backToTop.style.display = "block";
      } else {
        backToTop.style.display = "none";
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top function
  const scrollToTop = (): void => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Navbar */}
      <nav>
        <div style={{ display: "flex", alignItems: "center" }}>
          <img src="/logo.png" alt="ARISE Logo" />
          <span><b>A.R.I.S.E</b></span>
        </div>
        <ul>
          <li><a href="#home" className="active">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <a href="#contact" className="btn">Get in Touch</a>
      </nav>

      {/* Hero */}
      <section id="home" className="hero">
        <h1>
          We power <span>Innovation</span> through <br />
          Research, Services & Engineering
        </h1>
        <p>
          Transforming businesses with advanced research and intelligent solutions
        </p>
      </section>

      {/* About */}
      <section id="about">
        <div>
          <h2>About Us</h2>
          <p>
            At ARISE, we specialize in delivering cutting-edge solutions across research, engineering, and technology services. 
            Our mission is to drive innovation and empower businesses with tailored strategies for growth. 
            With a team of experts and a focus on high-quality service, we ensure that your business stays ahead of the curve. 
            Whether you're looking for advanced telecom infrastructure, energy-efficient solutions, or innovative designs, we have the expertise to make it happen.
          </p>
        </div>
        <img src="/about.jpg" alt="About ARISE" />
      </section>

      {/* Services */}
      <section id="services">
        <h2>Our Services</h2>
        <div className="services-grid">
          <div className="service">
            <img src="/telecom-installations.jpg" alt="Telecom Installations" />
            <span>📡</span>
            <h3>Telecom Installations</h3>
            <p>We provide end-to-end telecom installation services for cellular towers, fiber optics, and communication infrastructure.</p>
          </div>
          <div className="service">
            <img src="/telecom-civil.jpg" alt="Telecom Civil" />
            <span>🏗️</span>
            <h3>Telecom Civil</h3>
            <p>Specializing in civil works for telecom installations, including tower erections, civil foundation works, and site preparation.</p>
          </div>
          <div className="service">
            <img src="/civil-constructions.jpg" alt="Civil Constructions" />
            <span>🧱</span>
            <h3>Civil Constructions</h3>
            <p>Our civil construction services include infrastructure development, road works, buildings, and site works for telecom and other industries.</p>
          </div>
          <div className="service">
            <img src="/hvac-services.jpg" alt="HVAC Services" />
            <span>❄️</span>
            <h3>HVAC Services</h3>
            <p>Installation, maintenance, and repair of HVAC systems for residential, commercial, and industrial properties to ensure optimal comfort and air quality.</p>
          </div>
          <div className="service">
            <img src="/mechanical-fabrication.jpg" alt="Mechanical And Fabrication Services" />
            <span>🔧</span>
            <h3>Mechanical And Fabrication Services</h3>
            <p>Providing fabrication and assembly services for various mechanical equipment, including custom design and repair works.</p>
          </div>
          <div className="service">
            <img src="/solar-systems.jpg" alt="Solar Systems Installations And Supply" />
            <span>☀️</span>
            <h3>Solar Systems Installations And Supply</h3>
            <p>We offer installation and supply of solar energy systems, providing sustainable and cost-effective energy solutions for homes and businesses.</p>
          </div>
          <div className="service">
            <img src="/electrical-power-system.jpg" alt="Electrical And Power System" />
            <span>⚡</span>
            <h3>Electrical And Power System</h3>
            <p>Installation and maintenance of electrical systems, providing reliable power solutions for industrial and commercial clients.</p>
          </div>
          <div className="service">
            <img src="/core-networks.jpg" alt="Core Networks, Infrastructure & Maintenance" />
            <span>🌐</span>
            <h3>Core Networks, Infrastructure & Maintenance</h3>
            <p>We specialize in building and maintaining core networks, including infrastructure for communication and power systems.</p>
          </div>
          <div className="service">
            <img src="/generator-supply.jpg" alt="Generator Supply And Maintenance" />
            <span>🔋</span>
            <h3>Generator Supply And Maintenance</h3>
            <p>Supply, installation, and maintenance of industrial and commercial generators for backup power solutions.</p>
          </div>
          <div className="service">
            <img src="/general-order-supply.jpg" alt="General Order Supply" />
            <span>📦</span>
            <h3>General Order Supply</h3>
            <p>We provide various materials and supplies, including tools, machinery, and equipment for construction and telecom industries.</p>
          </div>
          <div className="service">
            <img src="/logistics-services.jpg" alt="Logistics Services" />
            <span>🚚</span>
            <h3>Logistics Services</h3>
            <p>Efficient logistics solutions, including transportation, warehousing, and distribution of goods for our clients.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Talk to Us!</h2>
        <p>
          Unsure if we're the right fit for your needs? No problem. Let's chat
          and explore how our AI solutions can align with your goals.
        </p>
        <a href="#contact">Get in Touch!</a>
      </section>

      {/* Useful Links */}
      <div className="useful-links">
        <div>
          <h3>Useful Links</h3>
          <ul>
            <li><a href="#home">› Home</a></li>
            <li><a href="#about">› About Us</a></li>
            <li><a href="#services">› Services</a></li>
          </ul>
        </div>
      </div>

      {/* Footer */}
      <footer id="contact">
        <p>© {new Date().getFullYear()} A.R.I.S.E. All rights reserved.</p>
        <p>Islamabad, Pakistan | contact@arise.org</p>
      </footer>

      {/* Back to Top Button */}
      <button id="backToTop" onClick={scrollToTop}>↑</button>
    </>
  );
}
