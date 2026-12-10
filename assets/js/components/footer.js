import { renderComponent } from "./render-component.js";

export function Footer(page) {
  return renderComponent(`
  <footer class="footer hjmh-footer">
    <div class="master-footer">
      <div class="hjmh-footer-grid">
        <div class="hjmh-footer-brand">
          <a href="index.html">
            <img src="assets/images/logo.webp" width="4879" height="3179" loading="lazy"
              alt="HJMH Innovations Limited home" />
          </a>
          <p>High-quality printing, production and branding for individuals, businesses and organisations.</p>
        </div>
        <div class="hjmh-footer-directory">
          <nav aria-labelledby="hjmh-footer-links">
            <h2 id="hjmh-footer-links">Quick Links</h2>
            <ul role="list">
              <li><a href="index.html">Home</a></li>
              <li><a href="about.html">About Us</a></li>
              <li><a href="services.html">Services</a></li>
              <li><a href="our-works.html">Our Works</a></li>
              <li><a href="contact.html">Contact Us</a></li>
            </ul>
          </nav>
          <nav aria-labelledby="hjmh-footer-services">
            <h2 id="hjmh-footer-services">Our Services</h2>
            <ul role="list">
              <li><a href="services.html#digital-printing">Digital Printing</a></li>
              <li><a href="services.html#large-format-printing">Large-Format Printing</a></li>
              <li><a href="services.html#corporate-stationery">Corporate Stationery</a></li>
              <li><a href="services.html#signage">Signage</a></li>
              <li><a href="services.html#branded-merchandise">Branded Merchandise</a></li>
              <li><a href="services.html#promotional-materials">Promotional Materials</a></li>
            </ul>
          </nav>
          <div>
            <h2>Visit Us</h2>
            <address>Suite B1, SHM Complex<br />Mabushi, Abuja, Nigeria</address>
            <a class="hjmh-footer-social" href="https://www.instagram.com/hjmh.innovations/"
              aria-label="HJMH Innovations on Instagram" target="_blank" rel="noopener noreferrer">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                aria-hidden="true" focusable="false">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
              Instagram
            </a>
          </div>
        </div>
      </div>
      <div class="hjmh-footer-bottom">
        <p>© ${new Date().getFullYear()} HJMH Innovations Limited. All rights reserved.</p>
        <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </div>
  </footer>
  `, page);
}
