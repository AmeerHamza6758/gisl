import { SITE_EMAIL } from "../site";
import type { LegalDocumentContent } from "./types";

export const privacyPolicy: LegalDocumentContent = {
  title: "Privacy Policy",
  subtitle:
    "How GISL collects, uses, shares and protects your personal information across our applications, programmes and events.",
  lastUpdated: "1 November 2026",
  sections: [
    {
      id: "information-we-collect",
      title: "Information We Collect",
      blocks: [
        {
          type: "list",
          intro: "GISL may collect personal information including your:",
          items: [
            "Name",
            "Email address",
            "Phone number",
            "Nationality",
            "Date of birth",
            "Educational background",
            "Professional experience",
            "Application documents",
            "Event registration details",
          ],
        },
        {
          type: "list",
          intro: "We may also collect technical information such as:",
          items: ["IP addresses", "Browser type", "Device information", "Cookies", "Website usage data"],
        },
      ],
    },
    {
      id: "how-we-use-your-information",
      title: "How We Use Your Information",
      blocks: [
        {
          type: "list",
          intro: "We use personal information to:",
          items: [
            "Process applications",
            "Manage registrations",
            "Communicate with applicants and participants",
            "Process payments",
            "Deliver programmes and events",
            "Improve our services",
            "Share relevant updates or promotional communications where permitted by law",
          ],
        },
      ],
    },
    {
      id: "applications-and-third-party-services",
      title: "Applications and Third-Party Services",
      blocks: [
        {
          type: "paragraph",
          text: "Personal information may be processed by this platform and other authorised service providers in accordance with their applicable privacy policies and our instructions.",
        },
      ],
    },
    {
      id: "cookies-and-website-analytics",
      title: "Cookies and Website Analytics",
      blocks: [
        {
          type: "paragraph",
          text: "Our website may use cookies and analytics tools to improve functionality and understand website usage.",
        },
        {
          type: "note",
          text: "You can manage cookies through your browser settings or any cookie preference tool provided on our website.",
        },
      ],
    },
    {
      id: "communications-and-marketing",
      title: "Communications and Marketing",
      blocks: [
        {
          type: "paragraph",
          text: "GISL may send application updates, event announcements, and information about future opportunities.",
        },
        {
          type: "note",
          text: "You may opt out of promotional communications at any time using the unsubscribe instructions provided. Essential administrative messages may still be sent.",
        },
      ],
    },
    {
      id: "information-sharing",
      title: "Information Sharing",
      blocks: [
        { type: "note", text: "GISL does not sell personal information." },
        {
          type: "list",
          intro:
            "When necessary to deliver our services, process transactions, meet legal obligations, or protect our rights and security, we may share information with:",
          items: [
            "Authorised team members",
            "Service providers",
            "Payment processors",
            "Event partners",
            "Relevant authorities",
          ],
        },
      ],
    },
    {
      id: "data-retention-and-security",
      title: "Data Retention and Security",
      blocks: [
        {
          type: "paragraph",
          text: "GISL retains personal information only for as long as reasonably necessary for application processing, event administration, recordkeeping, and legal compliance.",
        },
        {
          type: "paragraph",
          text: "We use reasonable technical and organisational measures to protect information against unauthorised access, loss, misuse, or disclosure. However, no electronic system can be guaranteed to be completely secure.",
        },
      ],
    },
    {
      id: "childrens-privacy",
      title: "Children's Privacy",
      blocks: [
        {
          type: "paragraph",
          text: "GISL handles personal information relating to applicants under 18 in accordance with applicable laws and safeguarding requirements.",
        },
        {
          type: "note",
          text: "Where required, appropriate consent from a parent or legal guardian will be obtained.",
        },
      ],
    },
    {
      id: "applicable-law-and-policy-updates",
      title: "Applicable Law and Policy Updates",
      blocks: [
        {
          type: "paragraph",
          text: "This Privacy Policy is governed by the applicable data protection and privacy laws of United States including any additional laws that apply to GISL’s activities or the individuals whose information it processes.",
        },
        {
          type: "paragraph",
          text: "GISL may update this policy from time to time. The latest version and revision date will be published on our official website.",
        },
      ],
    },
    {
      id: "contact-us",
      title: "Contact Us",
      blocks: [
        {
          type: "contact",
          intro:
            "For questions about this Privacy Policy or the handling of personal information, please contact:",
          organization: "Global Institute for Sustainable Leadership (GISL)",
          email: SITE_EMAIL,
        },
      ],
    },
  ],

};
