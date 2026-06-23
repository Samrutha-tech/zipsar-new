"use client";

import { Container } from "@/components/ui/Container";

/**
 * ═══════════════════════════════════════════════════════════════════
 *  GLOBAL FOOTER
 *
 *  Standard site footer featuring:
 *  - Company links
 *  - Services
 *  - Contact / Email
 *  - Social Links
 *  - Copyright & Tagline
 * ═══════════════════════════════════════════════════════════════════
 */

const footerLinks = {
  company: [
    { label: "About Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
  services: [
    { label: "UI/UX Design", href: "#" },
    { label: "Development", href: "#" },
    { label: "DevOps", href: "#" },
    { label: "AI Integration", href: "#" },
  ],
  contact: [
    { label: "hello@zipsar.com", href: "mailto:hello@zipsar.com" },
    { label: "Book a Call", href: "#" },
  ],
  socials: [
    { label: "LinkedIn", href: "#" },
    { label: "Twitter / X", href: "#" },
    { label: "GitHub", href: "#" },
    { label: "Dribbble", href: "#" },
  ]
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-(--z-narrative) border-t border-line bg-void pb-8 pt-16 mt-24">
      <Container size="narrative">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <span className="text-display text-foreground font-bold tracking-tight">ZIPSAR</span>
            <p className="mt-4 max-w-xs text-body text-muted">
              Ideas beyond dreams. We build digital products that redefine your tomorrow.
            </p>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="mb-4 text-label font-medium text-foreground">Company</h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-body text-muted transition-colors hover:text-neon-blue-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-blue rounded-sm px-1 -mx-1">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-label font-medium text-foreground">Services</h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-body text-muted transition-colors hover:text-neon-purple-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-purple rounded-sm px-1 -mx-1">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-label font-medium text-foreground">Contact & Social</h4>
            <ul className="flex flex-col gap-3 mb-6">
              {footerLinks.contact.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-body text-muted transition-colors hover:text-neon-blue-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-blue rounded-sm px-1 -mx-1">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <ul className="flex flex-col gap-3">
              {footerLinks.socials.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-body text-muted transition-colors hover:text-neon-purple-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-purple rounded-sm px-1 -mx-1">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between border-t border-line pt-8 sm:flex-row gap-4">
          <p className="text-body-sm text-muted">
            &copy; {currentYear} Zipsar. All rights reserved.
          </p>
          <p className="text-body-sm text-muted">
            Every pixel. Every line. A purpose.
          </p>
        </div>
      </Container>
    </footer>
  );
}
