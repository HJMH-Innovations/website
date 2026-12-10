import { renderComponent } from "./render-component.js";

export function Navbar(page) {
  return renderComponent(`
  <div class="master-navigation">
    <div data-animation="default" class="navbar w-nav" data-easing2="ease" data-easing="ease" data-collapse="medium"
      data-w-id="b37911c6-a26d-aee2-6377-d32fabf87afd" role="banner" data-no-scroll="1" data-duration="200"
      data-doc-height="1">
      <div class="nav-mobile-bg"></div>
      <div class="nav-container"><a href="index.html" class="brand-nav w-nav-brand"><img
            src="assets/images/logo.webp" width="4879" height="3179"
            alt="HJMH Innovations Limited" class="logo-nav" /></a>
        <nav role="navigation" class="nav-menu w-nav-menu">
          <div class="nav-menu-inner">
            <a href="about.html" class="nav-link w-inline-block">
              <div>About</div>
            </a><a href="services.html" class="nav-link w-inline-block">
              <div>Our Services</div>
            </a>
            <a href="our-works.html" class="nav-link w-inline-block">
              <div>Our Works</div>
            </a>
          </div>
        </nav>
        <div class="nav-right"><a href="contact.html" button="" data-wf--cta-small--variant="primary"
            class="cta-small hjmh-nav-contact w-inline-block">
            <div class="button-text-mask button-2">
              <div button-text="" class="button-text">Contact Us</div>
            </div>
            <div button-bg="" class="button-bg"></div>
          </a>
          <div class="menu-button w-nav-button">
            <div class="menu-button-inner open">
              <div class="icon-nav-menu w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"
                  viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L10 6M2 9H10M2 3L10 3" stroke="currentColor" stroke-width="var(--_❇️-icon---icon-stroke)"
                    stroke-linecap="round" stroke-linejoin="round" />
                </svg></div>
            </div>
            <div class="menu-button-inner close">
              <div class="icon-nav-menu w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"
                  viewBox="0 0 12 12" fill="none">
                  <path d="M9 3L3 9M3 3L9 9" stroke="currentColor" stroke-width="var(--_❇️-icon---icon-stroke)"
                    stroke-linecap="round" stroke-linejoin="round" />
                </svg></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  `, page);
}
