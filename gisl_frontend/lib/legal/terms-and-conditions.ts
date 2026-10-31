import { SITE_ADDRESS, SITE_EMAIL, SITE_URL } from "../site";
import type { LegalDocumentContent } from "./types";

export const termsAndConditions: LegalDocumentContent = {
  title: "Terms and Conditions",
  subtitle:
    "These Terms and Conditions govern the use of the Global Institute of Sustainable Leadership (GISL) website, programs, educational services, events, and other activities. By accessing our website, submitting an application, registering for a program, or using our services, you acknowledge that you have read and agreed to these terms.",
  lastUpdated: "1 November 2026",
  sections: [
    {
      id: "general-terms",
      title: "General Terms",
      blocks: [
        {
          type: "list",
          items: [
            `Global Institute of Sustainable Leadership (GISL) operates the website ${SITE_URL} ("Website").`,
            "GISL is committed to advancing sustainable development, leadership, education, research, and international cooperation.",
            "GISL reserves the right to update or modify these Terms and Conditions when necessary. Updated terms will be published on the official website.",
            "The country of registration and applicable governing jurisdiction of GISL is [Insert Country and Jurisdiction].",
            "Any dispute arising from the use of GISL's website or services shall be subject to the applicable laws of the relevant jurisdiction.",
          ],
        },
      ],
    },
    {
      id: "application-and-registration",
      title: "Application and Registration",
      blocks: [
        {
          type: "list",
          items: [
            "Applicants must provide accurate, complete, and truthful information when applying for GISL programs, courses, events, or other activities.",
            "Submission of an application does not guarantee admission, selection, scholarship, or participation.",
            "Admission and selection decisions are made according to the eligibility criteria and assessment procedures established for each program.",
            "GISL reserves the right to reject or cancel registrations involving false information, fraudulent documents, or failure to meet eligibility requirements.",
            "Applicants are responsible for reviewing program requirements, deadlines, and announcements before submitting their applications.",
          ],
        },
      ],
    },
    {
      id: "payment-terms",
      title: "Payment Terms",
      blocks: [
        {
          type: "list",
          items: [
            "Payments may be made through the payment methods officially provided by GISL, including eligible debit and credit cards.",
            "Applicable fees and currencies will be displayed during the checkout process.",
            "Currency conversion rates and additional transaction charges may be determined by the cardholder's financial institution.",
            "All application, registration, tuition, and participation fees are subject to the payment and refund conditions communicated for the relevant service or program.",
            "Fees are non-refundable unless otherwise specified in the applicable refund policy.",
            "Users are responsible for retaining payment receipts and transaction confirmations.",
          ],
        },
      ],
    },
    {
      id: "user-responsibilities-and-conduct",
      title: "User Responsibilities and Conduct",
      blocks: [
        {
          type: "list",
          items: [
            "Users must provide genuine information and use GISL's website and services for lawful purposes.",
            "Account holders are responsible for protecting their login credentials and maintaining account confidentiality.",
            "Fraudulent applications, forged documents, unauthorized payments, and misuse of GISL's platforms are prohibited.",
            "Participants must respect the institution's policies, academic guidelines, staff, instructors, and fellow participants.",
            "Any form of harassment, discrimination, abusive conduct, or disruption of institutional activities may result in suspension or termination of participation.",
            "GISL reserves the right to restrict access or withdraw participation where these terms are violated.",
          ],
        },
      ],
    },
    {
      id: "age-and-eligibility-requirements",
      title: "Age and Eligibility Requirements",
      blocks: [
        {
          type: "list",
          items: [
            "Age and eligibility requirements may vary depending on the nature of each program, course, or activity.",
            "Applicants must meet the requirements specified in the relevant program announcement.",
            "Individuals under the age of 18 may participate only where permitted by the relevant program and may be required to provide parental or legal guardian consent.",
            "GISL reserves the right to request supporting documents to verify age, identity, and eligibility.",
          ],
        },
      ],
    },
    {
      id: "information-collection-and-use",
      title: "Information Collection and Use",
      blocks: [
        {
          type: "paragraph",
          text: "GISL may collect personal information provided by website visitors, applicants, students, participants, and partners, including names, contact details, educational information, and other relevant records. Such information may be used for admissions, registration, communication, academic administration, program delivery, and institutional activities. GISL may also share relevant information with authorized service providers where necessary to support its operations.",
        },
        {
          type: "note",
          text: "Personal information will not be sold to third parties.",
        },
      ],
    },
    {
      id: "third-party-services",
      title: "Third-Party Services",
      blocks: [
        {
          type: "paragraph",
          text: "GISL may use external service providers and platforms for payment processing, website functionality, online registration, communication, social media integration, and other institutional services. These third-party services operate independently and may collect or process information under their own privacy policies and terms. GISL does not control the independent data-handling practices of these providers, and users are encouraged to review their respective policies before using such services.",
        },
      ],
    },
    {
      id: "intellectual-property",
      title: "Intellectual Property",
      blocks: [
        {
          type: "paragraph",
          text: "All institutional names, logos, trademarks, website content, publications, educational materials, graphics, photographs, and other resources published by GISL are protected by applicable intellectual property laws or belong to their respective rights holders. Reproduction, distribution, modification, or commercial use without prior authorization is prohibited.",
        },
      ],
    },
    {
      id: "programs-and-service-modifications",
      title: "Programs and Service Modifications",
      blocks: [
        {
          type: "paragraph",
          text: "GISL reserves the right to make reasonable changes to program structures, schedules, delivery methods, instructors, venues, and other arrangements when necessary. Any significant changes affecting registered participants will be communicated through appropriate official channels.",
        },
      ],
    },
    {
      id: "limitation-of-liability",
      title: "Limitation of Liability",
      blocks: [
        {
          type: "paragraph",
          text: "GISL shall not be held responsible for losses, interruptions, delays, or disruptions arising from circumstances beyond its reasonable control, including technical failures, third-party service interruptions, government restrictions, natural disasters, or other unforeseen events. GISL shall also not be responsible for decisions made independently by external authorities or service providers.",
        },
      ],
    },
    {
      id: "cancellation-and-refund-policy",
      title: "Cancellation and Refund Policy",
      blocks: [
        {
          type: "paragraph",
          text: "Program cancellations, withdrawal requests, refunds, and payment adjustments shall be handled according to the specific (refund policy) communicated for each course, program, or event. Applicants and participants are responsible for reviewing these conditions before making payments.",
        },
      ],
    },
    {
      id: "contact-information",
      title: "Contact Information",
      blocks: [
        {
          type: "paragraph",
          text: "For inquiries, clarification, or concerns regarding these Terms and Conditions, please contact the Global Institute of Sustainable Leadership through its official communication channels.",
        },
        {
          type: "list",
          intro: "Global Institute of Sustainable Leadership (GISL)",
          items: [
            `Website: ${SITE_URL}`,
            `Email: ${SITE_EMAIL}`,
            `Address: ${SITE_ADDRESS}`,
          ],
        },
        {
          type: "note",
          text: "Last Updated: 1 November 2026",
        },
      ],
    },
  ],
};
