"use client";

import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import {
  Activity,
  ArrowRight,
  CircleCheck,
  Globe,
  Info,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { useTranslation } from "@/components/language/LocaleProvider";
import type { MessageKey } from "@/lib/i18n/messages";

const inter = Inter({ subsets: ["latin"] });

type IconProps = React.SVGProps<SVGSVGElement>;

function FacebookIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13.5 22v-8.2h2.77l.42-3.22H13.5V8.53c0-.93.26-1.57 1.6-1.57h1.7V4.08c-.3-.04-1.31-.13-2.49-.13-2.47 0-4.16 1.51-4.16 4.27v2.37H7.36v3.21h2.79V22h3.35Z" />
    </svg>
  );
}

function LinkedinIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.25 2.36 4.25 5.43v6.31ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  );
}

function InstagramIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TwitterXIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.9 2H22l-7.4 8.46L23.3 22h-6.9l-5.4-6.7L4.8 22H1.6l7.9-9.03L1 2h7.06l4.9 6.13L18.9 2Zm-1.2 18h1.9L7.4 3.9H5.36L17.7 20Z" />
    </svg>
  );
}

function YoutubeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M22 12.06c0-1.9-.15-3.05-.44-4.14a2.94 2.94 0 0 0-2.06-2.06C18.24 5.5 12 5.5 12 5.5s-6.24 0-7.5.36a2.94 2.94 0 0 0-2.06 2.06C2.15 9.01 2 10.16 2 12.06c0 1.9.15 3.06.44 4.15a2.94 2.94 0 0 0 2.06 2.05c1.26.37 7.5.37 7.5.37s6.24 0 7.5-.37a2.94 2.94 0 0 0 2.06-2.05c.29-1.09.44-2.25.44-4.15Zm-11.75 2.9V9.16l5.15 2.9-5.15 2.9Z" />
    </svg>
  );
}

function PinterestIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.63 7.86 6.35 9.33-.09-.79-.17-2.01.04-2.88.19-.79 1.22-5.03 1.22-5.03s-.31-.62-.31-1.54c0-1.44.84-2.52 1.87-2.52.88 0 1.31.66 1.31 1.45 0 .88-.56 2.2-.85 3.42-.24 1.02.51 1.86 1.52 1.86 1.82 0 3.05-2.34 3.05-5.11 0-2.11-1.42-3.68-4-3.68-2.92 0-4.74 2.18-4.74 4.61 0 .84.25 1.43.63 1.89.18.21.2.3.14.54-.05.18-.16.63-.2.8-.07.26-.27.35-.5.25-1.39-.57-2.04-2.09-2.04-3.8 0-2.83 2.38-6.22 7.11-6.22 3.8 0 6.3 2.75 6.3 5.7 0 3.9-2.17 6.82-5.37 6.82-1.07 0-2.09-.58-2.43-1.24 0 0-.58 2.28-.7 2.72-.21.77-.63 1.54-1.01 2.15A10 10 0 1 0 12 2Z" />
    </svg>
  );
}

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/zoikomeds/",
    icon: FacebookIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/zoiko-meds/",
    icon: LinkedinIcon,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/zoikomeds/",
    icon: InstagramIcon,
  },
  { label: "Twitter", href: "https://x.com/ZoikoMeds", icon: TwitterXIcon },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@ZoikoMeds",
    icon: YoutubeIcon,
  },
  {
    label: "Pinterest",
    href: "https://www.pinterest.com/zoikomeds/",
    icon: PinterestIcon,
  },
];

/* [design text, href, existing translation key] */
type Item = [text: string, href: string, key?: MessageKey];

const columns: { title: string; titleKey?: MessageKey; links: Item[] }[] = [
  {
    title: "Platform",
    titleKey: "footer.columns.platform",
    links: [
      ["Platform Overview", "/overview/"],
      ["Features", "/features/"],
      ["Security & Trust", "/security/"],
      ["Integrations", "/integrations/"],
      [
        "Availability Confidence",
        "/availability-confidence/",
        "footer.platform.confidence",
      ],
    ],
  },
  {
    title: "Patients & Caregivers",
    links: [
      ["Medicine Search", "/searchmed/", "footer.platform.search"],
      ["Create Free Account", "/register", "footer.platform.createAccount"],
      ["Patient Portal", "/patient-portal/"],
      ["Saved Searches", "/saved-searches/", "footer.platform.savedSearches"],
      ["Availability Alerts", "/availability-alert/", "footer.platform.alerts"],
      ["Caregiver Access", "/caregiver-access/", "footer.platform.caregiver"],
      ["Prescriptions", "/prescriptions/"],
      ["Appointments", "/appointments/"],
    ],
  },
  {
    title: "Pharmacies",
    titleKey: "footer.columns.pharmacies",
    links: [
      ["Join the Network", "/join-the-network/", "footer.pharmacies.join"],
      ["Pharmacy Portal", "/pharmacy-portal/", "footer.pharmacies.portal"],
      [
        "Verification Standards",
        "/verification/",
        "footer.pharmacies.verification",
      ],
      [
        "Inventory Upload & Data Options",
        "/inventory-upload/",
        "footer.pharmacies.inventory",
      ],
      [
        "Confirmation Requests",
        "/confirmation-requests/",
        "footer.pharmacies.confirmations",
      ],
      ["Plans & Pricing", "/pricing/"],
      ["Pharmacy Support", "/pharmacy-support/", "footer.pharmacies.support"],
    ],
  },
  {
    title: "Healthcare Providers",
    titleKey: "footer.columns.providers",
    links: [
      ["Provider Overview", "/provider-overview/", "footer.providers.overview"],
      [
        "Patient Support Workflows",
        "/patient-support/",
        "footer.providers.patientSupport",
      ],
      ["Care Team Access", "/care-team-access/", "footer.providers.careTeam"],
      [
        "Availability Signals",
        "/availability-signals/",
        "footer.providers.signals",
      ],
      ["Referral Guidance", "/referral-guidance/", "footer.providers.referral"],
      ["Provider Support", "/provider-support/", "footer.providers.support"],
    ],
  },
  {
    title: "Enterprise",
    titleKey: "footer.columns.enterprise",
    links: [
      [
        "Enterprise Solutions",
        "/enterprise-solutions/",
        "footer.enterprise.solutions",
      ],
      ["Hospital Systems", "/hospital-systems/"],
      ["Clinic Networks", "/clinic-networks/"],
      ["Health Systems", "/health-systems/", "footer.enterprise.healthSystems"],
      [
        "Government & Public Health",
        "/government-public-health/",
        "footer.enterprise.government",
      ],
      ["API Access", "/api-access/"],
    ],
  },
  {
    title: "Intelligence",
    links: [
      ["Analytics", "/analytics/"],
      ["AI Insights", "/ai-insights/"],
      ["Reports", "/reports/"],
      [
        "ZoikoSignal™ Intelligence",
        "/zoikosignal-intelligence/",
        "footer.enterprise.signal",
      ],
      ["ZoikoAvail™ API", "/zoiko-avail-api/", "footer.enterprise.availApi"],
      ["MediBase™ Data", "/medibase-data/", "footer.enterprise.medibase"],
    ],
  },
  {
    title: "Company",
    titleKey: "footer.columns.company",
    links: [
      ["About ZoikoMeds", "/about/", "footer.company.about"],
      ["Zoiko Healthcare", "/zoiko-healthcare/", "footer.company.healthcare"],
      ["Zoiko Group", "/zoiko-group/", "footer.company.group"],
      ["Careers", "/careers/", "footer.company.careers"],
      ["Press", "/press/", "footer.company.press"],
      ["Contact", "/contact/", "footer.company.contact"],
    ],
  },
];

const legalLinks: Item[] = [
  ["Trust Center", "/trust-center/", "footer.legal.trustCenter"],
  ["Privacy Center", "/privacy-center/", "footer.legal.privacyCenter"],
  ["Terms of Use", "/terms-of-use/", "footer.legal.terms"],
  ["Cookie Settings", "/cookie-settings/", "footer.legal.cookies"],
  [
    "Medical Disclaimer",
    "/medical-disclaimer/",
    "footer.legal.medicalDisclaimer",
  ],
  [
    "Controlled Medicine Policy",
    "/controlled-medicine-policy/",
    "footer.legal.controlledMedicine",
  ],
  ["Accessibility", "/accessibility/", "footer.legal.accessibility"],
  ["Compliance", "/verification/", "footer.bottom.compliance"],
];

const headquarters = [
  {
    title: "Global Headquarters",
    lines: [
      "1401 21st Street, Suite R",
      "Sacramento, CA 95811",
      "United States",
    ],
  },
  {
    title: "European Headquarters",
    lines: [
      "167-169 Great Portland Street",
      "5th Floor London W1W 5PF",
      "United Kingdom",
    ],
  },
  {
    title: "Pan-Asian Headquarters",
    lines: [
      "17, 2nd Floor, 7th Main Road, II Stage",
      "Hoysala Nagar, Indiranagar,",
      "Bengaluru North, Bengaluru,",
      "Karnataka 560038, India",
    ],
  },
  {
    title: "Pan-African Headquarters",
    lines: [
      "9th Floor, 5th Street, Sandhurst",
      "Sandton, Johannesburg,",
      "Gauteng 2196, South Africa",
    ],
  },
];

const trustItems = [
  { text: "Privacy-led search", icon: ShieldCheck },
  { text: "Pharmacy verification", icon: CircleCheck },
  { text: "No public exact stock quantities", icon: Lock },
];

const container = "mx-auto w-full max-w-[1440px] px-5 sm:px-8 xl:px-[68px]";

const buttonBase =
  "inline-flex h-[46px] items-center justify-center gap-2.5 rounded-md border border-[#263d8b] px-4 text-sm font-semibold transition-colors";

export default function Footer() {
  const t = useTranslation();
  const year = new Date().getFullYear();
  const label = (text: string, key?: MessageKey) => (key ? t(key) : text);

  return (
    <footer className={`${inter.className} antialiased`}>
      {/* White CTA header */}
      <div className="bg-white">
        <div
          className={`${container} flex min-h-[122px] flex-col gap-5 py-4 lg:flex-row lg:items-start lg:justify-between lg:pb-0`}
        >
          <div className="lg:pt-2">
            <Link href="/" className="inline-block">
              <Image
                src="/logo.png"
                alt="ZoikoMeds"
                width={290}
                height={40}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="mt-2.5 text-[15px] font-semibold leading-5 text-[#1b2a55]">
              The global search layer for medicine availability.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:items-end">
            <div className="flex gap-[31px] text-[13.5px] font-semibold leading-4 text-[#263d8b]">
              <Link href="/sign-in/" className="hover:underline">
                Sign In
              </Link>
              <Link href="/register" className="hover:underline">
                Create Free Account
              </Link>
            </div>
            <div className="flex flex-col gap-[11px] sm:flex-row">
              <Link
                href="/searchmed/"
                className={`${buttonBase} bg-[#263d8b] text-white hover:bg-[#1e3172] sm:w-[212px]`}
              >
                Search Medicines <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/join-the-network/"
                className={`${buttonBase} text-[#263d8b] hover:bg-slate-50 sm:w-[279px]`}
              >
                Join Our Pharmacy Network <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/request-a-briefing/"
                className={`${buttonBase} text-[#263d8b] hover:bg-slate-50 sm:w-[196px]`}
              >
                Request a Briefing <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Navy area */}
      <div className="bg-[linear-gradient(96deg,#1a3069_0%,#152858_50%,#11204a_100%)] text-white">
        <div className={container}>
          {/* Trust row */}
          <div className="flex min-h-[54px] flex-wrap items-center justify-between gap-4 border-b border-white/10 py-3">
            <ul className="flex flex-wrap items-center gap-x-9 gap-y-2">
              {trustItems.map(({ text, icon: Icon }) => (
                <li
                  key={text}
                  className="flex items-center gap-1.5 text-sm font-semibold"
                >
                  <Icon
                    className="h-[18px] w-[18px] text-[#5fd4cf]"
                    strokeWidth={1.6}
                  />
                  {text}
                </li>
              ))}
            </ul>
            <Link
              href="/trust-center/"
              className="flex items-center gap-2 text-sm font-semibold text-[#6ee0da] hover:text-white"
            >
              Explore our Trust Center <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Status and social row */}
          <div className="flex min-h-[62px] flex-wrap items-center justify-between gap-4 border-b border-white/10 py-3">
            <div className="flex gap-[30px] text-sm font-semibold">
              <Link
                href="/trust-center/"
                className="flex items-center gap-1.5 hover:text-[#6ee0da]"
              >
                <Activity
                  className="h-[18px] w-[18px] text-[#5fd4cf]"
                  strokeWidth={1.6}
                />
                System Status
              </Link>
              <Link
                href="/enterprise/"
                className="flex items-center gap-1.5 hover:text-[#6ee0da]"
              >
                <Globe
                  className="h-[18px] w-[18px] text-[#5fd4cf]"
                  strokeWidth={1.6}
                />
                Global Coverage
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-[13.5px] font-medium">
                Connect with ZoikoMeds
              </span>
              <div className="flex gap-[11px]">
                {socialLinks.map(({ label: name, href, icon: Icon }) => (
                  <Link
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/25 bg-white/5 transition-colors hover:bg-white/15"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Link columns */}
          <nav className="grid grid-cols-2 gap-x-4 gap-y-10 border-b border-white/10 pb-[52px] pt-[44px] sm:grid-cols-3 lg:grid-cols-4 xl:min-h-[332px] xl:grid-cols-7">
            {columns.map((column) => (
              <div key={column.title}>
                <h4 className="mb-[14px] text-sm font-semibold leading-5 text-[#6ee0da]">
                  {label(column.title, column.titleKey)}
                </h4>
                <ul className="space-y-2">
                  {column.links.map(([text, href, key]) => (
                    <li key={text} className="text-[13.5px] leading-[18px]">
                      <Link
                        href={href}
                        className="text-slate-200 transition-colors hover:text-white"
                      >
                        {label(text, key)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          {/* Headquarters */}
          <div className="border-b border-white/10 pb-4 pt-4">
            <h3 className="text-[19px] font-bold leading-7">
              Zoiko Group Headquarters
            </h3>
            <div className="mt-3 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {headquarters.map((hq) => (
                <div
                  key={hq.title}
                  className="min-h-[104px] border-l-[3px] border-[#1a9691] pl-[10px]"
                >
                  <h4 className="text-sm font-semibold leading-5 text-[#6ee0da]">
                    {hq.title}
                  </h4>
                  <address className="mt-1.5 text-[13px] not-italic leading-[22px] text-slate-300">
                    {hq.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              ))}
            </div>
            <p className="mt-6 text-xs text-slate-400">
              Corporate headquarters do not indicate medicine availability or
              service activation in a market.
            </p>
          </div>

          {/* Legal & Trust */}
          <div className="pt-3">
            <h4 className="text-sm font-semibold leading-5 text-[#6ee0da]">
              Legal &amp; Trust
            </h4>
            <ul className="mt-3 flex flex-wrap gap-x-[29px] gap-y-2">
              {legalLinks.map(([text, href, key]) => (
                <li
                  key={text}
                  className="text-[13px] font-semibold leading-[18px]"
                >
                  <Link href={href} className="hover:text-[#6ee0da]">
                    {label(text, key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Disclaimer */}
          <div className="mt-3 flex gap-[10px] rounded-md border border-white/15 bg-white/[0.04] px-3 py-[11px]">
            <Info
              className="mt-px h-[19px] w-[19px] shrink-0 text-[#5fd4cf]"
              strokeWidth={1.6}
            />
            <div className="text-[12px] leading-[19px] text-slate-400">
              <p>
                <strong className="font-semibold text-white">
                  Medicine availability and safety:
                </strong>{" "}
                ZoikoMeds provides medicine availability information, including
                reported signals from participating verified pharmacies.
                Availability is confidence-based and not a guarantee of stock.
              </p>
              <p className="mt-1.5 xl:max-w-[1200px]">
                ZoikoMeds is not a pharmacy and does not prescribe, dispense,
                sell, deliver, or recommend medicines, or provide medical
                advice. Confirm availability directly with the pharmacy. Local
                laws, prescription and verification requirements, and pharmacist
                judgment apply.
              </p>
              <p className="mt-1.5">
                <strong className="font-semibold text-white">
                  Medical emergency?
                </strong>{" "}
                Contact your local emergency services immediately.
              </p>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-5 flex flex-col gap-3 border-t border-white/10 py-[17px] text-[12.5px] sm:flex-row sm:items-center sm:justify-between">
            <p className="text-slate-400">
              ZoikoMeds is a governed platform operated by Zoiko Healthcare
              Inc., a subsidiary of Zoiko Group Inc.
            </p>
            <p className="font-semibold">
              © {year} Zoiko Group Inc. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
