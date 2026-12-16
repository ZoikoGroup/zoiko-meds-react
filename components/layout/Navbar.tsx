"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Globe, Store, ShieldPlus, UserRound, ArrowRight } from "lucide-react";
import MegaMenu from "./MegaMenu";
import { platformMegaMenuConfig, patientsMegaMenuConfig, pharmaciesMegaMenuConfig, enterpriseMegaMenuConfig, intelligenceMegaMenuConfig } from "./megaMenuConfigs";
import { appUrl } from "@/lib/config";

interface DropdownItem { label: string; href: string; description?: string; }
interface NavItem { label: string; href?: string; dropdown?: DropdownItem[]; }

const NAV_ITEMS: NavItem[] = [
  { label: "Platform", href: "/platform/", dropdown: [
    { label: "Overview", href: "/overview/", description: "See the full platform" },
    { label: "Features", href: "/features", description: "Core capabilities" },
    { label: "Security", href: "/security/", description: "Enterprise-grade security" },
    { label: "Integrations", href: "/integrations/", description: "Connect your tools" },
  ]},
  { label: "Patients", href: "/patient/", dropdown: [
    { label: "Patient Portal", href: "/patient-portal/", description: "Access health records" },
    { label: "Prescriptions", href: "/prescriptions/", description: "Manage medications" },
    { label: "Appointments", href: "/appointments/", description: "Schedule & track visits" },
    { label: "Medicine Search", href: "/searchmed/", description: "Find verified pharmacy availability" },
  ]},
  { label: "Pharmacies", href: "/pharmacy/", dropdown: [
    { label: "Join the Network", href: "/join-the-network/", description: "Verified pharmacy onboarding & claim" },
    { label: "Pharmacy Portal", href: "/pharmacy-portal/", description: "Dashboard, requests & inventory signals" },
    { label: "Inventory Data Options", href: "/inventory-upload/", description: "PMS/API, SFTP/CSV, or manual upload" },
    { label: "Verification & Compliance", href: "/verification/", description: "Credential and license standards" },
    { label: "Pricing", href: "/pricing", description: "Compare free and paid pharmacy plans." },
  ]},
  { label: "Enterprise", href: "/enterprise/", dropdown: [
    { label: "Hospital Systems", href: "/hospital-systems/", description: "Large-scale deployments" },
    { label: "Clinic Networks", href: "/clinic-networks/", description: "Multi-location management" },
    { label: "API Access", href: "/api-access/", description: "Custom integrations" },
    { label: "Government & Public Health", href: "/government-public-health/", description: "Shortage intelligence & public dashboards" },
  ]},
  { label: "Intelligence", href: "/intelligence/", dropdown: [
    { label: "Analytics", href: "/analytics/", description: "Data-driven insights" },
    { label: "AI Insights", href: "/ai-insights/", description: "Predictive health intelligence" },
    { label: "Reports", href: "/reports", description: "Compliance & performance" },
    { label: "ZoikoSignal™", href: "/zoikosignal-intelligence/", description: "Shortage intelligence for enterprise use" },
  ]},
  { label: "About", href: "/about/", dropdown: [
    { label: "About ZoikoMeds", href: "/about/", description: "Our mission and story" },
    { label: "Trust Center", href: "/trust-center", description: "Security, privacy & compliance" },
    { label: "Careers", href: "/careers", description: "Join the team" },
    { label: "Press", href: "/press", description: "News and media resources" },
    { label: "Contact", href: "/contact", description: "Get in touch" },
  ]},
];

const MEGA_MENU_LABELS = ["Platform", "Patients", "Pharmacies", "Enterprise", "Intelligence"] as const;

function DropdownMenu({ items, visible, onItemClick }: { items: DropdownItem[]; visible: boolean; onItemClick: () => void }) {
  return (
    <div style={{
      position: "absolute", top: "100%", left: "50%",
      transform: visible ? "translateX(-50%) translateY(0) scale(1)" : "translateX(-50%) translateY(-8px) scale(0.96)",
      marginTop: "10px", width: "232px", backgroundColor: "white",
      borderRadius: "14px", boxShadow: "0 12px 36px rgba(19,29,68,0.16)",
      border: "1px solid #eef1f6", overflow: "hidden", zIndex: 50,
      transition: "opacity 0.2s cubic-bezier(0.16,1,0.3,1), transform 0.22s cubic-bezier(0.16,1,0.3,1)",
      opacity: visible ? 1 : 0, pointerEvents: visible ? "auto" : "none",
    }}>
      <div style={{ padding: "8px 0" }}>
        {items.map((item, i) => (
          <Link key={item.label} href={item.href}
            style={{
              display: "flex", flexDirection: "column", padding: "10px 16px", textDecoration: "none",
              transition: "background 0.15s ease, transform 0.15s ease",
              transitionDelay: visible ? `${i * 25}ms` : "0ms",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "#F0F4FF"; e.currentTarget.style.transform = "translateX(2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.transform = "translateX(0)"; }}
            onClick={onItemClick}
          >
            <span style={{ fontSize: "13px", fontWeight: 600, color: "#1E2F6E" }}>{item.label}</span>
            {item.description && <span style={{ fontSize: "11px", color: "#9ca3af", marginTop: "2px" }}>{item.description}</span>}
          </Link>
        ))}
      </div>
    </div>
  );
}

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "5px", width: "22px", height: "22px" }}>
      <span style={{ display: "block", height: "2px", background: "#1E2F6E", borderRadius: "2px", transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), opacity 0.3s", transformOrigin: "center", transform: open ? "rotate(45deg) translateY(7px)" : "none" }} />
      <span style={{ display: "block", height: "2px", background: "#1E2F6E", borderRadius: "2px", transition: "opacity 0.2s", opacity: open ? 0 : 1 }} />
      <span style={{ display: "block", height: "2px", background: "#1E2F6E", borderRadius: "2px", transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), opacity 0.3s", transformOrigin: "center", transform: open ? "rotate(-45deg) translateY(-7px)" : "none" }} />
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setMobileOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = original; };
    }
  }, [mobileOpen]);

  const handleMouseEnter = (label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(label);
  };
  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 120);
  };
  const closeDropdown = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(null);
  };

  return (
    <>
      <style>{`
        @keyframes navPing {
          75%, 100% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes navFadeSlideDown {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .nav-desktop { display: none !important; }
        .nav-tablet-ctas { display: none !important; }
        .nav-hamburger { display: flex !important; }
        .nav-logo-img { width: 132px !important; height: 33px !important; }
        .nav-topbar-emergency, .nav-topbar-emergency-divider { display: none !important; }
        .nav-topbar-divider, .nav-topbar-network { display: none !important; }
        .nav-topbar-join, .nav-topbar-join-divider { display: none !important; }

        /* Small phones */
        @media (min-width: 380px) {
          .nav-logo-img { width: 144px !important; height: 36px !important; }
        }

        /* Tablets and up: show network item in the top bar */
        @media (min-width: 640px) {
          .nav-topbar-divider { display: block !important; }
          .nav-topbar-network { display: flex !important; }
          .nav-logo-img { width: 156px !important; height: 39px !important; }
        }

        /* Tablets: show a compact CTA (icon button) instead of full hamburger-only */
        @media (min-width: 768px) and (max-width: 1023px) {
          .nav-tablet-ctas { display: flex !important; }
        }

        @media (min-width: 900px) {
          .nav-topbar-join-divider { display: block !important; }
          .nav-topbar-join { display: flex !important; }
        }

        /* Top bar emergency notice needs the full desktop width */
        @media (min-width: 1200px) {
          .nav-topbar-emergency-divider { display: block !important; }
          .nav-topbar-emergency { display: flex !important; }
        }

        /* Desktop nav kicks in */
        @media (min-width: 1024px) {
          .nav-desktop { display: flex !important; }
          .nav-hamburger { display: none !important; }
          .nav-tablet-ctas { display: none !important; }
          .nav-logo-img { width: 160px !important; height: 40px !important; }
        }

        /* Large desktop: a touch more breathing room */
        @media (min-width: 1280px) {
          .nav-container { padding-left: 32px !important; padding-right: 32px !important; }
        }

        .nav-link-underline {
          position: relative;
        }
        .nav-link-underline::after {
          content: "";
          position: absolute;
          left: 12px; right: 12px; bottom: 4px;
          height: 2px;
          border-radius: 2px;
          background: #00A99D;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.25s cubic-bezier(0.4,0,0.2,1);
        }
        .nav-link-underline:hover::after,
        .nav-link-underline[data-active="true"]::after {
          transform: scaleX(1);
        }

        @media (prefers-reduced-motion: reduce) {
          * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
        }
      `}</style>

      {/* ── TOP INFO BAR ── */}
      <div style={{
        maxHeight: scrolled ? "0px" : "44px",
        opacity: scrolled ? 0 : 1,
        overflow: "hidden",
        transition: "max-height 0.4s cubic-bezier(0.4,0,0.2,1), opacity 0.35s ease",
        backgroundColor: "#16265C",
      }}>
        <div className="nav-container" style={{
          maxWidth: "1280px", margin: "0 auto", padding: "0 16px",
          height: "44px", display: "flex", alignItems: "center", justifyContent: "space-between",
          minWidth: 0,
        }}>
          {/* Status */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0, minWidth: 0 }}>
            <span style={{ position: "relative", display: "inline-flex", width: "9px", height: "9px", flexShrink: 0 }}>
              <span style={{
                position: "absolute", inset: 0, borderRadius: "50%",
                backgroundColor: "#00C2B2", opacity: 0.7,
                animation: "navPing 1.5s cubic-bezier(0,0,0.2,1) infinite",
              }} />
              <span style={{ position: "relative", display: "inline-flex", width: "9px", height: "9px", borderRadius: "50%", backgroundColor: "#00C2B2" }} />
            </span>
            <span style={{ color: "rgba(255,255,255,0.92)", fontSize: "12.5px", fontWeight: 500, whiteSpace: "nowrap" }}>
              Infrastructure Monitoring: <span style={{ color: "#00C2B2", fontWeight: 600 }}>Operational</span>
            </span>
          </div>

          {/* Network */}
          <div className="nav-topbar-divider" style={{ width: "1px", height: "18px", backgroundColor: "rgba(255,255,255,0.2)", margin: "0 18px", flexShrink: 0 }} />
          <div className="nav-topbar-network" style={{ alignItems: "center", gap: "8px", flexShrink: 0 }}>
            <Globe size={16} color="#00C2B2" style={{ flexShrink: 0 }} />
            <span style={{ color: "rgba(255,255,255,0.92)", fontSize: "12.5px", fontWeight: 500, whiteSpace: "nowrap" }}>
              Global Medicine Availability Network
            </span>
          </div>

          {/* Join */}
          <div className="nav-topbar-join-divider" style={{ width: "1px", height: "18px", backgroundColor: "rgba(255,255,255,0.2)", margin: "0 18px", flexShrink: 0 }} />
          <Link href="/join-the-network/" className="nav-topbar-join" style={{
            alignItems: "center", gap: "8px", flexShrink: 0, textDecoration: "none",
            color: "rgba(255,255,255,0.92)", transition: "color 0.15s ease",
          }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#00C2B2"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.92)"; }}
          >
            <Store size={16} color="#00C2B2" style={{ flexShrink: 0 }} />
            <span style={{ fontSize: "12.5px", fontWeight: 500, whiteSpace: "nowrap" }}>
              Join Our Pharmacy Network
            </span>
          </Link>

          {/* Emergency */}
          <div className="nav-topbar-emergency-divider" style={{ width: "1px", height: "18px", backgroundColor: "rgba(255,255,255,0.2)", margin: "0 18px", flexShrink: 0 }} />
          <div className="nav-topbar-emergency" style={{ alignItems: "center", gap: "8px", flexShrink: 1, minWidth: 0 }}>
            <ShieldPlus size={16} color="rgba(255,255,255,0.85)" style={{ flexShrink: 0 }} />
            <span style={{
              color: "rgba(255,255,255,0.85)", fontSize: "11.5px", textDecoration: "underline",
              textUnderlineOffset: "2px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
            }}>
              For medical emergencies, contact your local emergency services.
            </span>
          </div>
        </div>
      </div>

      {/* ── MAIN NAVBAR ── */}
      <header style={{
        position: scrolled ? "fixed" : "relative",
        top: 0, left: 0, right: 0, zIndex: 50,
        backgroundColor: "white",
        borderBottom: "1px solid #f0f0f0",
        boxShadow: scrolled ? "0 4px 20px rgba(19,29,68,0.10)" : "none",
        transition: "box-shadow 0.3s ease",
        width: "100%",
      }}>
        <div style={{
          height: "2px",
          background: "linear-gradient(90deg, #1E2F6E, #00A99D, #1E2F6E)",
          opacity: scrolled ? 1 : 0,
          transition: "opacity 0.3s ease",
        }} />

        <div className="nav-container" style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 16px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "76px", gap: "12px" }}>

            {/* Logo */}
            <Link href="/" style={{ display: "flex", alignItems: "center", textDecoration: "none", flexShrink: 0, transition: "transform 0.2s ease" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1.02)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
            >
              <Image
                src="/logo.png"
                alt="ZoikoMeds"
                width={160}
                height={40}
                priority
                className="nav-logo-img"
                style={{ objectFit: "contain", width: "144px", height: "36px" }}
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="nav-desktop" style={{ alignItems: "center", gap: "2px", flex: 1, justifyContent: "center" }}>
              {NAV_ITEMS.map((item) => (
                <div key={item.label} style={{ position: "relative" }}
                  onMouseEnter={() => item.dropdown && handleMouseEnter(item.label)}
                  onMouseLeave={handleMouseLeave}
                >
                  {/* Plain link (no dropdown) */}
                  {!item.dropdown ? (
                    <Link href={item.href!} className="nav-link-underline" style={{
                      display: "flex", alignItems: "center",
                      padding: "8px 14px", borderRadius: "8px",
                      fontSize: "15px", fontWeight: 600, textDecoration: "none",
                      fontFamily: "var(--font-jakarta), sans-serif",
                      color: "#16265C", whiteSpace: "nowrap",
                      transition: "color 0.15s ease, background 0.15s ease",
                    }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#00A99D"; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "#16265C"; }}
                    >
                      {item.label}
                    </Link>
                  ) : item.href ? (
                    /* Clickable link that also has a dropdown */
                    <Link href={item.href} className="nav-link-underline" data-active={activeDropdown === item.label} style={{
                      display: "flex", alignItems: "center", gap: "6px",
                      padding: "8px 14px", borderRadius: "8px",
                      fontSize: "15px", fontWeight: 600, textDecoration: "none", cursor: "pointer",
                      fontFamily: "var(--font-jakarta), sans-serif", whiteSpace: "nowrap",
                      backgroundColor: activeDropdown === item.label ? "#F0F4FF" : "transparent",
                      color: activeDropdown === item.label ? "#00A99D" : "#16265C",
                      transition: "all 0.15s ease",
                    }}>
                      {item.label}
                      <ChevronDown size={14} style={{ transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1)", transform: activeDropdown === item.label ? "rotate(180deg)" : "rotate(0deg)" }} />
                    </Link>
                  ) : (
                    /* Button with dropdown, no direct link */
                    <button className="nav-link-underline" data-active={activeDropdown === item.label} style={{
                      display: "flex", alignItems: "center", gap: "6px",
                      padding: "8px 14px", borderRadius: "8px", border: "none",
                      fontSize: "15px", fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap",
                      fontFamily: "var(--font-jakarta), sans-serif",
                      backgroundColor: activeDropdown === item.label ? "#F0F4FF" : "transparent",
                      color: activeDropdown === item.label ? "#00A99D" : "#16265C",
                      transition: "all 0.15s ease",
                    }}>
                      {item.label}
                      <ChevronDown size={14} style={{ transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1)", transform: activeDropdown === item.label ? "rotate(180deg)" : "rotate(0deg)" }} />
                    </button>
                  )}

                  {item.dropdown && !MEGA_MENU_LABELS.includes(item.label as typeof MEGA_MENU_LABELS[number]) && (
                    <DropdownMenu items={item.dropdown} visible={activeDropdown === item.label} onItemClick={closeDropdown} />
                  )}
                </div>
              ))}

              {/* Mega menus rendered outside the per-item wrapper so they can center on the full header instead of the (narrow, off-center) trigger */}
              <MegaMenu
                config={platformMegaMenuConfig}
                visible={activeDropdown === "Platform"}
                onEnter={() => handleMouseEnter("Platform")}
                onLeave={handleMouseLeave}
                onItemClick={closeDropdown}
              />
              <MegaMenu
                config={patientsMegaMenuConfig}
                visible={activeDropdown === "Patients"}
                onEnter={() => handleMouseEnter("Patients")}
                onLeave={handleMouseLeave}
                onItemClick={closeDropdown}
              />
              <MegaMenu
                config={pharmaciesMegaMenuConfig}
                visible={activeDropdown === "Pharmacies"}
                onEnter={() => handleMouseEnter("Pharmacies")}
                onLeave={handleMouseLeave}
                onItemClick={closeDropdown}
              />
              <MegaMenu
                config={enterpriseMegaMenuConfig}
                visible={activeDropdown === "Enterprise"}
                onEnter={() => handleMouseEnter("Enterprise")}
                onLeave={handleMouseLeave}
                onItemClick={closeDropdown}
              />
              <MegaMenu
                config={intelligenceMegaMenuConfig}
                visible={activeDropdown === "Intelligence"}
                onEnter={() => handleMouseEnter("Intelligence")}
                onLeave={handleMouseLeave}
                onItemClick={closeDropdown}
              />
            </nav>

            {/* Desktop CTAs */}
            <div className="nav-desktop" style={{ alignItems: "center", gap: "14px", flexShrink: 0 }}>
              <Link href={appUrl("/login")} style={{
                display: "flex", alignItems: "center", gap: "8px",
                fontSize: "15px", fontWeight: 600, color: "#16265C",
                padding: "10px 18px", borderRadius: "10px", textDecoration: "none",
                transition: "all 0.18s ease", border: "1.5px solid #00A99D", whiteSpace: "nowrap",
                fontFamily: "var(--font-jakarta), sans-serif",
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = "#E6F7F5"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = "transparent"; }}
              >
                <UserRound size={18} color="#00A99D" />
                Sign In
              </Link>
              <Link href={appUrl("/register")} style={{
                display: "flex", alignItems: "center", gap: "8px",
                background: "linear-gradient(135deg, #00A99D 0%, #008577 100%)", color: "white",
                fontSize: "15px", fontWeight: 600,
                padding: "11px 22px", borderRadius: "10px", textDecoration: "none",
                boxShadow: "0 4px 14px rgba(0,133,119,0.32)",
                transition: "all 0.2s cubic-bezier(0.4,0,0.2,1)", whiteSpace: "nowrap",
                fontFamily: "var(--font-jakarta), sans-serif",
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 22px rgba(0,133,119,0.45)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 14px rgba(0,133,119,0.32)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
              >
                Get Started
                <ArrowRight size={17} />
              </Link>
            </div>

            {/* Tablet compact CTA (icon-only, between mobile and desktop) */}
            <div className="nav-tablet-ctas" style={{ alignItems: "center", gap: "8px", flexShrink: 0 }}>
              <Link href={appUrl("/register")} aria-label="Get Started" style={{
                display: "flex", alignItems: "center", justifyContent: "center",
                width: "40px", height: "40px",
                backgroundColor: "#00A99D", color: "white",
                borderRadius: "10px", textDecoration: "none",
                boxShadow: "0 2px 10px rgba(0,169,157,0.32)",
                transition: "all 0.2s ease",
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.backgroundColor = "#019186"; (e.currentTarget as HTMLElement).style.transform = "scale(1.06)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.backgroundColor = "#00A99D"; (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
              >
                <ArrowRight size={18} />
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button className="nav-hamburger" onClick={() => setMobileOpen(!mobileOpen)}
              style={{ padding: "8px", borderRadius: "8px", border: "none", background: "transparent", cursor: "pointer", flexShrink: 0, transition: "background 0.15s ease" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#F4F6FA"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <HamburgerIcon open={mobileOpen} />
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Menu */}
        <div className="nav-hamburger-menu" style={{
          maxHeight: mobileOpen ? "85vh" : "0px", opacity: mobileOpen ? 1 : 0,
          overflow: "hidden", transition: "max-height 0.4s cubic-bezier(0.4,0,0.2,1), opacity 0.3s ease",
          borderTop: "1px solid #f0f0f0",
        }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 16px 20px", overflowY: "auto", maxHeight: "75vh", WebkitOverflowScrolling: "touch" }}>
            {NAV_ITEMS.map((item, idx) => (
              <div key={item.label} style={{
                borderBottom: "1px solid #f7f7f7",
                animation: mobileOpen ? `navFadeSlideDown 0.3s ease ${idx * 35}ms both` : "none",
              }}>
                {/* Mobile: plain link for items without dropdown, accordion for others */}
                {!item.dropdown ? (
                  <Link href={item.href!}
                    style={{ display: "block", padding: "14px 4px", fontSize: "15px", fontWeight: 600, color: "#1f2937", textDecoration: "none" }}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      {item.href ? (
                        <Link href={item.href}
                          style={{ flex: 1, padding: "14px 4px", fontSize: "15px", fontWeight: 600, color: "#1f2937", textDecoration: "none", fontFamily: "var(--font-jakarta), sans-serif" }}
                          onClick={() => setMobileOpen(false)}
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <span style={{ flex: 1, padding: "14px 4px", fontSize: "15px", fontWeight: 600, color: "#1f2937", fontFamily: "var(--font-jakarta), sans-serif" }}>
                          {item.label}
                        </span>
                      )}
                      <button onClick={() => setMobileExpanded(mobileExpanded === item.label ? null : item.label)}
                        aria-label={`Toggle ${item.label} submenu`}
                        aria-expanded={mobileExpanded === item.label}
                        style={{
                          padding: "14px 6px", background: "none", border: "none", cursor: "pointer",
                          display: "flex", alignItems: "center", color: mobileExpanded === item.label ? "#00A99D" : "#9ca3af",
                          transition: "color 0.2s ease",
                        }}
                      >
                        <ChevronDown size={16} style={{ transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1)", transform: mobileExpanded === item.label ? "rotate(180deg)" : "rotate(0deg)" }} />
                      </button>
                    </div>
                    <div style={{ maxHeight: mobileExpanded === item.label ? "420px" : "0px", overflow: "hidden", transition: "max-height 0.3s cubic-bezier(0.4,0,0.2,1)" }}>
                      <div style={{ paddingBottom: "10px", paddingLeft: "10px", display: "flex", flexDirection: "column", gap: "4px" }}>
                        {item.dropdown.map((sub) => (
                          <Link key={sub.label} href={sub.href}
                            style={{ padding: "10px 12px", fontSize: "13.5px", color: "#6b7280", textDecoration: "none", borderRadius: "10px", transition: "all 0.15s ease" }}
                            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#00A99D"; (e.currentTarget as HTMLElement).style.background = "#f0fdfb"; }}
                            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "#6b7280"; (e.currentTarget as HTMLElement).style.background = "transparent"; }}
                            onClick={() => setMobileOpen(false)}
                          >{sub.label}</Link>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", paddingTop: "18px" }}>
              <Link href={appUrl("/login")} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "12px", fontSize: "14px", fontWeight: 600, color: "#16265C", border: "1.5px solid #00A99D", borderRadius: "10px", textDecoration: "none", transition: "background 0.15s ease" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#E6F7F5"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
                onClick={() => setMobileOpen(false)}>
                <UserRound size={16} color="#00A99D" />
                Sign In
              </Link>
              <Link href={appUrl("/register")} style={{
                display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                textAlign: "center", padding: "12px", fontSize: "14px", fontWeight: 600, color: "white",
                background: "linear-gradient(135deg, #00A99D 0%, #008577 100%)", borderRadius: "10px", textDecoration: "none",
                boxShadow: "0 4px 14px rgba(0,133,119,0.32)",
              }}
                onClick={() => setMobileOpen(false)}>
                Get Started
                <ArrowRight size={16} />
              </Link>
            </div>
            <p style={{ marginTop: "16px", fontSize: "11px", color: "#9ca3af", lineHeight: 1.5, textAlign: "center" }}>
              For emergencies, call local emergency services. ZoikoMeds does not provide medical advice.
            </p>
          </div>
        </div>
      </header>

      {scrolled && <div style={{ height: "78px" }} />}
    </>
  );
}
