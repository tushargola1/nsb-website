
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Offcanvas from "./Offcanvas";
import "./css/Navbar.css";

/* ─── Main Navigation Data ─────────────────────────────── */

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about-us",
    children: [
      { label: "Officiating Director NSB", href: "/about/officiating-director-nsb" },
      { label: "Governing Board", href: "/about/governing-board" },
      { label: "Governance Committee", href: "/about/governance-committee" },
      { label: "NEARS", href: "/about/nears" },
      {
        label: "Leader's Message",
        href: "#",
        children: [
          {
            label: "Message from CMD Desk",
            href: "/about/message-from-cmd-desk",
          },
          {
            label: "Officiating Director's Message",
            href: "/about/officiating-director-message",
          },
        ],
      },
    ],
  },
  { label: "Our Faculty", href: "/faculty" },
  {
    label: "Programmes",
    href: "#",
    children: [
      {
        label: "PGDM (Executive)",
        href: "/programmes/pgdm-executive",
        children: [
          {
            label: "Meet Our Current Batch",
            href: "/students",
          },
        ],
      },
      {
        label: "PGDM (Energy Management)",
        href: "/programmes/pgdm-energy-management",
      },
      { label: "Doctoral (Ph.D.)", href: "/programmes/doctoral-phd" },
    ],
  },
  { label: "Executive Education", href: "/executive-education" },
  {
    label: "Research & Consultancy",
    href: "#",
    children: [
      {
        label: "Faculty Publications",
        href: "/research/faculty-publications",
      },
      { label: "Consultancy", href: "/research/consultancy" },
      {
        label: "Centres of Excellence",
        href: "/research/centres-of-excellence",
      },
      {
        label: "Student Projects",
        href: "/research/student-projects",
      },
    ],
  },
  {
    label: "Corporate Relations",
    href: "#",
    children: [
      {
        label: "Townhall Series",
        href: "/corporate-relations/townhall-series",
      },
      {
        label: "Guest Lecture Series",
        href: "/corporate-relations/guest-lecture-series",
      },
      { label: "Placements", href: "/corporate-relations/placements" },
      { label: "Vyapti Newsletter", href: "/newsletter" },
    ],
  },
  {
    label: "Admissions",
    href: "/admission",
    children: [
      {
        label: "PGDM Energy Management",
        href: "/admission/pgdm-energy-management",
      },
      {
        label: "PGDM (Executive)",
        href: "/admission/pgdm-executive",
      },
    ],
  },
  { label: "Careers", href: "/careers" },
];

/* ─── Important Links Data ─────────────────────────────── */

const IMPORTANT_LINKS = [
  {
    label: "Administrative Staff",
    href: "/administrative-staff",
  },
  {
    label: "Academic Calendar 2026",
    href: "/academic-calendar-2026",
  },
  {
    label: "Academic Holidays 2026",
    href: "/academic-holidays-2026",
  },
  {
    label: "Programme Structure & Course Outlines",
    href: "https://drive.google.com/drive/folders/1Hn4LY5Ex7u7BaqAKlp8icKJfz2Nfxip9?usp=sharing",
    redirectUrl:
      "https://drive.google.com/drive/folders/1Hn4LY5Ex7u7BaqAKlp8icKJfz2Nfxip9?usp=sharing",
  },
  {
    label: "Institutional Committees",
    href: "/institutional-committees",
  },
  {
    label: "SIP Guidelines (PGDM-EM)",
    href: "https://drive.google.com/file/d/1XmVrvpoz6ml6UpVfOckldRA2kLxVJTb9/view?usp=share_link",
    redirectUrl:
      "https://drive.google.com/file/d/1XmVrvpoz6ml6UpVfOckldRA2kLxVJTb9/view?usp=share_link",
  },
  {
    label: "AICTE LOA / EOAs",
    href: "#",
    children: [
      {
        label: "LOA 2014",
        href: "https://drive.google.com/file/d/1I_AKkQSO-lvjkD3Qwa_gslqhQvnNpp5x/view?usp=share_link",
        redirectUrl:
          "https://drive.google.com/file/d/1I_AKkQSO-lvjkD3Qwa_gslqhQvnNpp5x/view?usp=share_link",
      },
      {
        label: "EOA Report 2021-22",
        href: "https://drive.google.com/file/d/1wXvzjJaqa0f1pMhwOBUSQYgsTqfwXPlN/view?usp=share_link",
        redirectUrl:
          "https://drive.google.com/file/d/1wXvzjJaqa0f1pMhwOBUSQYgsTqfwXPlN/view?usp=share_link",
      },
      {
        label: "EOA Report 2022-23",
        href: "https://drive.google.com/file/d/1gOTCvzEarE-BFX2CgRgXa4G9OTCsBD3G/view?usp=share_link",
        redirectUrl:
          "https://drive.google.com/file/d/1gOTCvzEarE-BFX2CgRgXa4G9OTCsBD3G/view?usp=share_link",
      },
      {
        label: "EOA Report 2023-24",
        href: "https://drive.google.com/file/d/1D07281Co1C2yqB_BKNm1m9hSdN0bDkiN/view?usp=sharing",
        redirectUrl:
          "https://drive.google.com/file/d/1D07281Co1C2yqB_BKNm1m9hSdN0bDkiN/view?usp=sharing",
      },
      {
        label: "EOA Report 2024-25",
        href: "https://drive.google.com/file/d/1PMbia2eawqDY7EI-4AEoc1qWMd99SXKT/view?usp=sharing",
        redirectUrl:
          "https://drive.google.com/file/d/1PMbia2eawqDY7EI-4AEoc1qWMd99SXKT/view?usp=sharing",
      },
      {
        label: "EOA Report 2026-27",
        href: "https://drive.google.com/file/d/1cceBwMubuX0MzShfleExaYa7dLx_5xOB/view?usp=sharing",
        redirectUrl:
          "https://drive.google.com/file/d/1cceBwMubuX0MzShfleExaYa7dLx_5xOB/view?usp=sharing",
      },
    ],
  },
  {
    label: "Disclosures",
    href: "/disclosures",
  },
  {
    label: "Financials",
    href: "/financials",
  },
  {
    label: "Media Coverage",
    href: "/media-coverage",
  },
  {
    label: "Student Feedback",
    href: "/student-feedback",
  },
  {
    label: "Grievance Form",
    href: "/grievance-redressal",
  },
  {
    label: "Tenders",
    href: "/tenders",
  },
  {
    label: "Archives",
    href: "/archives",
  },
];

/* ─── Quick Links ───────────────────────────────────────── */

const QUICK_LINKS = [
  { label: "Mandatory Disclosures", href: "/mandatory-disclosures" },
  { label: "Learning Resource Centre", href: "/learning-resource-centre" },
  { label: "Testimonials", href: "/testimonials" },
  {
    label: "ERP Login",
    href: "https://nsb.nurecampus.com/dashboard-login",
    external: true,
  },
  { label: "Contact", href: "/contact" },
];

/* ─── Desktop Dropdown Item ─────────────────────────────── */

function DropdownItem({ item, level = 0 }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const hasChildren = item.children && item.children.length > 0;

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  if (!hasChildren) {
    return (
      <li>
        <Link
          href={item.redirectUrl || item.href}
          target={item.redirectUrl ? "_blank" : undefined}
          rel={item.redirectUrl ? "noopener noreferrer" : undefined}
        >
          {item.label}
        </Link>
      </li>
    );
  }

  return (
    <li
      ref={ref}
      className={`nsb-has-children${level > 0 ? " nsb-nested" : ""}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link href={item.href}>
        {item.label}
        <svg
          className="nsb-arrow ms-1"
          viewBox="0 0 10 6"
          width="10"
          height="6"
          aria-hidden="true"
        >
          <path
            d="M1 1l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </Link>

      <ul
        className={`nsb-submenu nsb-level-${level}${open ? " nsb-open" : ""}`}
      >
        {item.children.map((child) => (
          <DropdownItem
            key={child.label}
            item={child}
            level={level + 1}
          />
        ))}
      </ul>
    </li>
  );
}

/* ─── Desktop Top Dropdown ─────────────────────────────── */

function TopDropdown() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="top-dropdown"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <span className="top-dropdown-title">
        Important Links
        <i className="fa-solid fa-chevron-down ms-1"></i>
      </span>

      {open && (
        <ul className="top-dropdown-menu">
          {IMPORTANT_LINKS.map((item) => (
            <DropdownItem
              key={item.label}
              item={item}
              level={0}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

/* ─── Mobile Accordion Item ────────────────────────────── */

function MobileItem({ item, depth = 0 }) {
  const [open, setOpen] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  return (
    <li className={`nsb-mob-item depth-${depth}`}>
      <div className="nsb-mob-row">
        <Link
          href={item.redirectUrl || item.href}
          target={item.redirectUrl ? "_blank" : undefined}
          rel={item.redirectUrl ? "noopener noreferrer" : undefined}
          className="nsb-mob-link"
        >
          {item.label}
        </Link>

        {hasChildren && (
          <button
            className={`nsb-mob-toggle${open ? " nsb-mob-open" : ""}`}
            onClick={() => setOpen((prev) => !prev)}
            aria-label={`Toggle ${item.label}`}
            aria-expanded={open}
            type="button"
          >
            <svg
              viewBox="0 0 10 6"
              width="12"
              height="12"
              aria-hidden="true"
            >
              <path
                d="M1 1l4 4 4-4"
                stroke="currentColor"
                strokeWidth="1.8"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </button>
        )}
      </div>

      {hasChildren && open && (
        <ul className="nsb-mob-sub">
          {item.children.map((child) => (
            <MobileItem
              key={child.label}
              item={child}
              depth={depth + 1}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

/* ─── Mobile Topbar Dropdown ───────────────────────────── */

function MobileTopbarMenu({ pathname }) {
  const [open, setOpen] = useState(false);
 useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div className="nsb-mobile-topbar-menu">
      <button
        type="button"
        className="nsb-mobile-topbar-trigger"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
      >
        <i
          className={`fa-solid ${open ? "fa-close" : "fa-bars"}`}
        ></i>
      </button>

      {open && (
        <div className="nsb-mobile-topbar-dropdown">
          <div className="nsb-mobile-topbar-dropdown-section">
            <strong>Important Links</strong>

            <ul className="nsb-mobile-topbar-list">
              {IMPORTANT_LINKS.map((item) => (
                <MobileItem
                  key={item.label}
                  item={item}
                  depth={0}
                />
              ))}
            </ul>
          </div>

          <div className="nsb-mobile-topbar-dropdown-section">
            <strong>Quick Links</strong>

            {QUICK_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Main Navbar ──────────────────────────────────────── */

export default function Navbar() {
  const [sticky, setSticky] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [offcanvasOpen, setOffcanvasOpen] = useState(false);

  const pathname = usePathname();

  // Close drawer only after the route pathname changes.
  // Clicking the current page will not close the drawer.
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Sticky navbar
  useEffect(() => {
    const onScroll = () => {
      const shouldStick = window.scrollY > 100;

      setSticky((prev) =>
        prev !== shouldStick ? shouldStick : prev
      );
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Lock body scrolling while drawer or offcanvas is open
  useEffect(() => {
    document.body.style.overflow =
      mobileOpen || offcanvasOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen, offcanvasOpen]);

  return (
    <>
      {/* ── Top Utility Bar ─────────────────────────────── */}

      <div className="nsb-topbar bg-white">
        <div className="nsb-topbar-inner">

          {/* Contact Information */}

          <div className="top-contact-info d-flex align-items-center gap-4 flex-wrap text-dark">
            <a
              href="tel:+919958880671"
              className="contact-item fs-4 fw-semibold"
            >
              <i className="fas fa-phone-alt me-2"></i>
              +91-99588-80671
            </a>

            <a
              href="mailto:admission@nsb.ac.in"
              className="contact-item fs-4 fw-semibold"
            >
              <i className="fas fa-envelope me-2"></i>
              admission@nsb.ac.in
            </a>
          </div>

          {/* Desktop Topbar Links */}

          <div className="nsb-topbar-links fw-semibold">
            <TopDropdown />

            <Link href="/mandatory-disclosures">
              Mandatory Disclosures
            </Link>

            <Link href="/learning-resource-centre">
              Learning Resource Centre
            </Link>

            <Link href="/testimonials">
              Testimonials
            </Link>

            <Link
              href="https://nsb.nurecampus.com/dashboard-login"
              target="_blank"
              rel="noopener noreferrer"
            >
              ERP Login
            </Link>

            <Link href="/contact">
              Contact
            </Link>
          </div>

          {/* Separate Mobile Topbar Menu */}

          <MobileTopbarMenu pathname={pathname} />

        </div>
      </div>

      {/* ── Logo Band ───────────────────────────────────── */}

      <div className="nsb-logoband">
        <div className="nsb-logoband-inner container px-0">

          <Link href="/" className="nsb-logo-wrap">
            <Image
              src="/assets/images/logo/nsblogo.webp"
              width={250}
              height={100}
              alt="NSB Logo"
              priority
            />
          </Link>

          <div className="nsb-logo-wrap nsb-logo-center">
            <Image
              src="/assets/images/logo/midlogo.jpg"
              width={200}
              height={70}
              alt="NSB Mid Logo"
              priority
            />
          </div>

          <div className="nsb-logo-wrap">
            <Image
              src="/assets/images/logo/ntpclogo.webp"
              width={90}
              height={80}
              alt="NTPC Logo"
              priority
            />
          </div>

        </div>
      </div>

      {/* ── Main Sticky Navbar ──────────────────────────── */}

      <header
        className={`nsb-navbar${sticky ? " nsb-navbar--sticky" : ""}`}
      >
        <div className="nsb-navbar-inner justify-content-between">

          {/* Sticky Logo */}

          <Link
            href="/"
            className={`nsb-sticky-logo${
              sticky ? " nsb-sticky-logo--visible" : ""
            }`}
          >
            <Image
              src="/assets/images/logo/nsblogo.webp"
              width={130}
              height={45}
              alt="NSB Logo"
            />
          </Link>

          {/* Desktop Navigation */}

          <nav
            className="nsb-desktop-nav"
            aria-label="Main navigation"
          >
            <ul className="nsb-menu">
              {NAV_ITEMS.map((item) => (
                <DropdownItem
                  key={item.label}
                  item={item}
                  level={0}
                />
              ))}
            </ul>
          </nav>

          {/* Mobile Logo */}

          <div className="mobile-logo-div">
            <Link href="/" className="mobile-logo">
              <Image
                src="/assets/images/logo/nsblogo.webp"
                width={130}
                height={45}
                alt="NSB Logo"
              />
            </Link>
          </div>

          {/* Hamburger */}

          <div className="nsb-navbar-actions">
            <button
              type="button"
              className={`nsb-hamburger${
                mobileOpen ? " nsb-hamburger--open" : ""
              }`}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
            >
              <i className={`fa-solid ${mobileOpen ? 'fa-close' : 'fa-bars'}`}></i>
            </button>
          </div>

        </div>

        {/* ── Main Mobile Navigation Drawer ─────────────── */}

        <div
          className={`nsb-mobile-drawer${
            mobileOpen ? " nsb-mobile-drawer--open" : ""
          }`}
          aria-hidden={!mobileOpen}
        >
          <div className="nsb-mobile-drawer-inner">

            {/* Only Main Navigation Items */}

            <ul className="nsb-mob-menu">
              {NAV_ITEMS.map((item) => (
                <MobileItem
                  key={item.label}
                  item={item}
                  depth={0}
                />
              ))}
            </ul>

          </div>
        </div>
      </header>

      {/* ── Mobile Drawer Overlay ───────────────────────── */}

      {mobileOpen && (
        <div
          className="nsb-mobile-overlay"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* ── Offcanvas ───────────────────────────────────── */}

      <Offcanvas
        open={offcanvasOpen}
        onClose={() => setOffcanvasOpen(false)}
      />
    </>
  );
}
