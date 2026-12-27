/** All editable content lives here. Later the admin dashboard can serve this from MongoDB. */
import profile from "../public/images/nikhil-profile-image.jpeg";
import heroImage from "../public/images/heroimage.jpg"
import beep from "../public/images/beepCert.png"
import nehal from "../public/images/nehal.png"
import hdfc from "../public/images/hdfc.png"
import sbi from "../public/images/sbi.png"

import { StaticImageData } from "next/image";
export const LOAN_TYPES = [
  "Home loan",
  "Personal loan",
  "Loan against property",
  "Business loan",
  "Education loan",
  "OD / CC limit",
  "CIBIL score check",
  "Mortgage loan",
  "Commercial property loan",
  "Car loan",
  "Balance transfer loan",
  "Loan against securities",
  "Working capital loan",
] as const;

export type LoanType = (typeof LOAN_TYPES)[number];

/** True outside production. Used to show labelled placeholders that never appear on the live site. */
export const isDev = process.env.NODE_ENV !== "production";

export type Review = {
  name?: string;
  loan?: LoanType;
  text?: string;
  /** Add a photo only with the customer's written permission, e.g. "/images/reviews/asha.jpg" */
  photo?: StaticImageData;
};

/** Only banks and institutions with a verified business relationship. Logos must be official files supplied by the client. */
export type Partner = { name: string; logo?: StaticImageData };

export type Credential = {
  title: string;
  issuer?: string;
  year?: string;
  /** Scan or preview of the certificate, e.g. "/credentials/home-loan-excellence.jpg" */
  image?: StaticImageData;
};


export const site = {
  businessName: "K&N Financial Services",
  // TODO: replace with the client's real details. Empty values are hidden on the live site.
  phone: "7798013968", // e.g. "+919800000000"
  email: "knfinanceservices@gmail.com", // e.g. "hello@example.com"
  address: "Dombivali West", // full office address
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "", // digits only, e.g. "919800000000"
  whatsappMessage: "Hi K&N Financial Services, I would like to ask about a loan.",
  /** e.g. { label: "Instagram", href: "https://www.instagram.com/..." } */
  socials: [
    {label: "Instagram", href: "https://www.instagram.com/kn_financial_services/"}
  ] as { label: string; href: string }[],
  founder: {
    name: "Nikhil",
    role: "Founder, K&N Financial Services",
    bio: "Nikhil, the founder of K&N Financial Services, brings over 3.5 years of professional experience in home loan advisory and sales. His previous experience with HDFC Sales Pvt. Ltd. has helped him develop industry knowledge and a customer-focused approach to financial services.",
    photo: profile, // e.g. "/images/founder.jpg". Leave empty until a real photo is supplied.
    facts: [
      { value: "3.5+ years", label: "in home loan advisory and sales" },
      { value: "HDFC Sales Pvt. Ltd.", label: "previous experience" },
    ],
  },
  heroPhoto: "", // e.g. "/images/hero.jpg"
  /** Add banks only after the client confirms the relationship. Example: { name: "HDFC Bank", logo: "/partners/hdfc.svg" } */
  partners: [
    {name: "HDFC",logo: hdfc },
    {name: "SBI", logp: sbi}
  ] as Partner[],
  /** Titles as supplied by the client. Add issuer, year and a scan once the documents are available. */
  credentials: [
    { title: "Certificate of Excellence: Home Loan DSA & Agent Skills",image: beep },
    // { title: "Home Loan Advisory & Agent Skill Assessment Certificate ID: HLDS-2026-2026-eacbd5cs-896455", issuer: "Beep Learning", year: "2026" },
  ] as Credential[],
  /** Shown only when a value is filled in, e.g. { label: "Udyam Registration No.", value: "UDYAM-XX-00-0000000" } */
  registrations: [{ label: "Udyam (MSME) Registration No.", value: "UDYAM-MH-33-0733937" }] as { label: string; value: string }[],
  /** Only real reviews, published with the customer's permission. */
  reviews: [
    { name: "Nehal Visawe", loan: "Education loan", text: "K&N Finance really helped me when i was looking education loan", photo: nehal },
    {name: "Rohit", loan: "Personal loan", text: "I get the personal loan so easily with the help of kn finance, really good for the persons who have no idea about loans"},
  ] as Review[],
};

export const SERVICES: { title: LoanType; text: string; icon: string }[] = [
  { title: "Personal loan", text: "Unsecured funds for weddings, medical costs, travel or consolidating dues.", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-4 4-6 8-6s8 2 8 6" },
  { title: "Business loan", text: "Working capital, equipment or expansion for your business.", icon: "M3 8h18v12H3zM8 8V5h8v3M3 13h18" },
  { title: "Home loan", text: "Buy, build or renovate a home, or move an existing loan to another lender.", icon: "M3 11l9-7 9 7M5 10v10h14V10M10 20v-5h4v5" },
  { title: "Loan against property", text: "Borrow against a residential or commercial property you already own.", icon: "M4 21V5l8-2v18M12 9l8 2v10H4M7 8h2M7 12h2M7 16h2M16 15h1" },
  { title: "Mortgage loan", text: "Funds secured against your property for large personal or business needs.", icon: "M6 3h9l4 4v14H6zM14 3v5h5M9 13l3-2 3 2v4H9z" },
  { title: "Commercial property loan", text: "For buying shops and non-residential properties.", icon: "M4 9l1-5h14l1 5M4 9c0 1.5 1.5 2 2.7 2S9.3 10.5 10 9c.7 1.5 1.5 2 2 2s2.3-.5 3-2c.7 1.5 1.5 2 2.7 2S20 10.5 20 9M5 11v9h14v-9M10 20v-5h4v5" },
  { title: "Car loan", text: "Finance for a new or used car.", icon: "M3 13l2-6h14l2 6M3 13v5h18v-5M3 13h18M7 18v2M17 18v2" },
  { title: "Balance transfer loan", text: "Move an existing loan to another lender and explore a lower interest rate.", icon: "M4 8h14l-3-3M20 16H6l3 3" },
  { title: "Loan against securities", text: "Borrow against shares, mutual funds or other approved securities you hold.", icon: "M3 3v18h18M7 15l4-4 3 3 5-6" },
  { title: "Working capital loan", text: "Short-term funds to run day-to-day business operations smoothly.", icon: "M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H3zM3 7l2-3h12M16 13h3" },
  { title: "Education loan", text: "Fees and living costs for study in India or abroad.", icon: "M2 9l10-5 10 5-10 5L2 9Zm4 2v5c3 3 9 3 12 0v-5M22 9v6" },
  { title: "OD / CC limit", text: "An overdraft or cash credit line that you draw on when you need it.", icon: "M20 7v5h-5M4 17v-5h5M5.5 9a7 7 0 0 1 12-2L20 12M4 12l2.5 5a7 7 0 0 0 12-2" },
];
