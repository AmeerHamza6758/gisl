import type { Metadata } from "next";
import LegalDocument from "../components/legal/LegalDocument";
import { privacyPolicy } from "@/lib/legal/privacy-policy";

export const metadata: Metadata = {
  title: "Privacy Policy | GISL",
  description: "Read GISL's privacy policy to understand how we collect, use, and protect your data.",
};

export default function PrivacyPolicyPage() {
  return <LegalDocument content={privacyPolicy} image="/images/privacy.png" />;
}
