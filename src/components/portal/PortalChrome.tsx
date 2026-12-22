import { OfficePhoneRow } from "@/components/contact/OfficePhoneLinks";
import { portalStatusLabel } from "@/lib/portal-labels";
import { statusKey, type PortalContact } from "@/lib/portal-view";
import Image from "next/image";
import type { ReactNode } from "react";

export function PortalLogo() {
  return (
    <Image
      className="portal-logo"
      src="/assets/images/logo.webp"
      alt="HJMH Innovations Limited"
      width={136}
      height={88}
      priority
    />
  );
}

export function PortalOpening() {
  return (
    <main className="portal-loading" role="status" aria-live="polite">
      <span className="portal-spinner" aria-hidden="true" />
      <p>Loading. Please wait.</p>
    </main>
  );
}

export function PortalGate({
  eyebrow = "Client portal",
  title,
  lede,
  contact,
  children,
}: {
  eyebrow?: string;
  title: string;
  lede: string;
  contact: PortalContact;
  children?: ReactNode;
}) {
  return (
    <main className="portal-gate">
      <div className="portal-gate-stack">
        <div className="portal-gate-brand">
          <PortalLogo />
          <span>HJMH Innovations</span>
        </div>
        <div className="portal-gate-card">
          <div className="portal-gate-card-mark">
            <PortalLogo />
          </div>
          <p className="portal-eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="portal-lede">{lede}</p>
          {children}
          <PortalContactLinks contact={contact} compact />
        </div>
      </div>
    </main>
  );
}

export function StatusPill({ status }: { status: string }) {
  const label = portalStatusLabel(status);
  return (
    <span className="portal-status" data-status={statusKey(label)}>
      {label}
    </span>
  );
}

export function PortalContactBand({ contact }: { contact: PortalContact }) {
  return (
    <section className="portal-contact" aria-labelledby="portal-contact-title">
      <div className="portal-contact-inner">
        <div className="portal-contact-grid">
          <div className="portal-contact-brand">
            <PortalLogo />
            <div>
              <h2 id="portal-contact-title">Contact HJMH</h2>
              <p>Email, call, or WhatsApp the studio about your jobs.</p>
            </div>
          </div>
          <div className="portal-contact-field">
            <h3>Email</h3>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
          <div className="portal-contact-field">
            <h3>Phone</h3>
            <div className="portal-contact-phones">
              {contact.phones.map((phone) => (
                <OfficePhoneRow key={phone.href} phone={phone} variant="portal" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PortalContactLinks({ contact, compact }: { contact: PortalContact; compact?: boolean }) {
  if (compact) {
    return (
      <aside className="portal-gate-contact" aria-label="Contact HJMH">
        <p className="portal-gate-contact-lead">Questions? Reach the studio.</p>
        <p className="portal-gate-contact-email">
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
      </aside>
    );
  }

  return (
    <div className="portal-contact">
      <p>Contact HJMH</p>
      <a href={`mailto:${contact.email}`}>{contact.email}</a>
      {contact.phones.map((phone) => (
        <OfficePhoneRow key={phone.href} phone={phone} variant="portal" />
      ))}
    </div>
  );
}
