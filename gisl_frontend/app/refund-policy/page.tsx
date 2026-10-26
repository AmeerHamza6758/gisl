import type { Metadata } from "next";
import LegalDocument from "../components/legal/LegalDocument";
import { refundPolicy } from "@/lib/legal/refund-policy";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | GISL",
  description:
    "GISL's refund and cancellation terms for application processing fees, participation fees, event changes and travel reimbursement.",
};

export default function RefundPolicyPage() {
  return <LegalDocument content={refundPolicy} />;
}
