import type { Metadata } from "next";
import LegalDocument from "../components/legal/LegalDocument";
import { termsAndConditions } from "@/lib/legal/terms-and-conditions";

export const metadata: Metadata = {
  title: "Terms & Conditions | GISL",
  description: "Review the terms and conditions governing the use of GISL's website and services.",
};

export default function TermsAndConditionsPage() {
  return <LegalDocument content={termsAndConditions} />;
}
