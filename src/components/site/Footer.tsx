"use client";

import { SiteSvgImg } from "@/components/decor/SiteSvgImg";
import Image from "next/image";
import Link from "next/link";
import { FooterYear } from "./FooterYear";
import { footerQuickLinks, footerServiceLinks } from "./nav-links";

export function Footer() {

  return (
    <footer className="footer hjmh-footer">
      <div className="master-footer">
        <div className="hjmh-footer-grid">
          <div className="hjmh-footer-brand">
            <Link href="/">
              <Image
                src="/assets/images/logo.webp"
                width={4879}
                height={3179}
                alt="HJMH Innovations Limited home"
                loading="lazy"
              />
            </Link>
            <p>
              High-quality printing, production and branding for individuals, businesses and
              organisations.
            </p>
          </div>
          <div className="hjmh-footer-directory">
            <nav aria-labelledby="hjmh-footer-links">
              <h2 id="hjmh-footer-links">Quick Links</h2>
              <ul role="list">
                {footerQuickLinks.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={() => window.scrollTo({ top: 0, left: 0, behavior: "instant" })}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-labelledby="hjmh-footer-services">
              <h2 id="hjmh-footer-services">Our Services</h2>
              <ul role="list">
                {footerServiceLinks.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h2>Visit Us</h2>
              <address>
                Suite B1, SHM Complex
                <br />
                Mabushi, Abuja, Nigeria
              </address>
              <a
                className="hjmh-footer-social"
                href="https://www.instagram.com/hjmh.innovations/"
                aria-label="HJMH Innovations on Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiteSvgImg file="instagram-footer.svg" className="hjmh-footer-instagram-icon" />
                Instagram
              </a>
            </div>
          </div>
        </div>
        <div className="hjmh-footer-bottom">
          <p>
            © <FooterYear /> HJMH Innovations Limited. All rights reserved.
          </p>
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}