import type { Metadata } from "next";
// Assuming you rename the client component to LoginPageClient for clarity
import AdminLoginPage from "./login/page"; 

// The metadata object remains exactly as you provided
export const metadata: Metadata = {
  metadataBase: new URL("https://carelee.lk"),
  title: "Carelee.lk – Find Trusted Caregivers & Home Care Services in Sri Lanka",
  description:
    "Carelee.lk helps families across Sri Lanka find verified caregivers and care institutions for elderly care, home nursing, and special needs support. Search by service type and district to connect directly with trusted caregivers.",
  openGraph: {
    title: "Carelee.lk – Trusted Caregivers & Elderly Care in Sri Lanka",
    description:
      "Discover experienced caregivers, nursing services, and care institutions across Sri Lanka. Compare profiles, reviews, and connect directly with caregivers through Carelee.lk.",
    url: "https://carelee.lk",
    siteName: "Carelee.lk",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Carelee.lk – Find Trusted Caregivers Near You",
    description:
      "Carelee.lk connects Sri Lankan families with verified caregivers and care institutions for home and elderly care.",
  },
};

// This is the default export for the Next.js page
export default function LoginPage() {
  // Renders the client component
  return <AdminLoginPage />;
}