"use client";

import { gsap } from "gsap";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { primaryNav } from "./nav-links";

function navActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  return <NavbarFrame key={pathname} pathname={pathname} />;
}

function NavbarFrame({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const burgerRef = useRef<SVGSVGElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const close = useCallback(() => setOpen(false), []);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const overlay = overlayRef.current;
    const menu = menuRef.current;
    const burger = burgerRef.current;
    if (!root || !overlay || !menu || !burger) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = burger.querySelector(".nav-burger-top");
    const mid = burger.querySelector(".nav-burger-mid");
    const bot = burger.querySelector(".nav-burger-bot");
    const links = menu.querySelectorAll(".nav-link");

    const media = gsap.matchMedia();
    media.add("(max-width: 991px)", () => {
      gsap.set(overlay, { autoAlpha: 0, display: "none" });
      gsap.set(menu, { autoAlpha: 0, y: 0, display: "none" });
      gsap.set(links, { y: 14, autoAlpha: 0 });
      gsap.set([top, mid, bot], { transformOrigin: "50% 50%" });

      if (reduced) {
        const snap = (show: boolean) => {
          gsap.set(overlay, { autoAlpha: show ? 1 : 0, display: show ? "block" : "none" });
          gsap.set(menu, { autoAlpha: show ? 1 : 0, y: 0, display: show ? "block" : "none" });
          gsap.set(links, { y: 0, autoAlpha: 1 });
          gsap.set(top, { y: show ? 3 : 0, rotation: show ? 45 : 0 });
          gsap.set(mid, { autoAlpha: show ? 0 : 1, scaleX: show ? 0 : 1 });
          gsap.set(bot, { y: show ? -3 : 0, rotation: show ? -45 : 0 });
        };
        timelineRef.current = {
          play: () => snap(true),
          reverse: () => snap(false),
          kill: () => undefined,
        } as unknown as gsap.core.Timeline;
        return () => {
          timelineRef.current = null;
        };
      }

      const timeline = gsap.timeline({
        paused: true,
        defaults: { ease: "power3.out" },
      });

      timeline
        .set([overlay, menu], { display: "block" })
        .to(overlay, { autoAlpha: 1, duration: 0.32 }, 0)
        .to(menu, { autoAlpha: 1, y: 0, duration: 0.42 }, 0)
        .to(links, { y: 0, autoAlpha: 1, duration: 0.34, stagger: 0.06 }, 0.1)
        .to(top, { y: 3, rotation: 45, duration: 0.34, ease: "power2.inOut" }, 0)
        .to(mid, { autoAlpha: 0, scaleX: 0, duration: 0.18, ease: "power1.in" }, 0)
        .to(bot, { y: -3, rotation: -45, duration: 0.34, ease: "power2.inOut" }, 0);

      timelineRef.current = timeline;
      return () => {
        timeline.kill();
        timelineRef.current = null;
      };
    });

    return () => media.revert();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("w--nav-menu-open", open);
    const timeline = timelineRef.current;
    if (timeline) {
      if (open) timeline.play();
      else timeline.reverse();
    }
    return () => document.body.classList.remove("w--nav-menu-open");
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 991) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div className="master-navigation" ref={rootRef}>
      <div
        data-animation="default"
        data-collapse="medium"
        className={`navbar w-nav${open ? " w--nav-menu-open" : ""}`}
        role="banner"
      >
        <div
          ref={overlayRef}
          className="nav-mobile-bg"
          onClick={close}
          aria-hidden="true"
        />
        <div className="nav-container">
          <Link href="/" className="brand-nav w-nav-brand" onClick={close}>
            <Image
              src="/assets/images/logo.webp"
              width={4879}
              height={3179}
              alt="HJMH Innovations Limited"
              className="logo-nav"
              priority
            />
          </Link>
          <nav
            ref={menuRef}
            role="navigation"
            className="nav-menu w-nav-menu"
            {...(open ? { "data-nav-menu-open": "" } : {})}
          >
            <div className="nav-menu-inner">
              {primaryNav.map(({ href, label }) => {
                const current = navActive(pathname, href);
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`nav-link w-inline-block${current ? " w--current" : ""}`}
                    aria-current={current ? "page" : undefined}
                    onClick={close}
                  >
                    <div>{label}</div>
                  </Link>
                );
              })}
            </div>
          </nav>
          <div className="nav-right">
            <Link
              href="/contact"
              className="cta-small hjmh-nav-contact w-inline-block"
              onClick={close}
            >
              <div className="button-text-mask button-2">
                <div className="button-text">Contact Us</div>
              </div>
              <div className="button-bg" />
            </Link>
            <button
              type="button"
              className={`menu-button w-nav-button${open ? " w--open" : ""}`}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="menu-button-inner open">
                <svg
                  ref={burgerRef}
                  className="nav-burger"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <line className="nav-burger-top" x1="2" y1="3" x2="10" y2="3" />
                  <line className="nav-burger-mid" x1="2" y1="6" x2="10" y2="6" />
                  <line className="nav-burger-bot" x1="2" y1="9" x2="10" y2="9" />
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}