import { SITE_EMAIL } from "../site";
import type { LegalDocumentContent } from "./types";

export const refundPolicy: LegalDocumentContent = {
  title: "Refund & Cancellation Policy",
  subtitle:
    "Terms for application processing fees, participation fees, cancellations, event changes and travel reimbursement.",
  lastUpdated: "1 November 2026",
  sections: [
    {
      id: "general-refund-policy",
      title: "General Refund Policy",
      blocks: [
        {
          type: "paragraph",
          text: "The Global Institute for Sustainable Leadership aims to provide delegates with a professional, informative, and enriching experience through its international conferences, leadership assemblies, forums, and other programmes.",
        },
        {
          type: "paragraph",
          text: "This Refund and Cancellation Policy outlines the terms applicable to application processing fees, participation fees, cancellations, event changes, and travel reimbursement arrangements.",
        },
        {
          type: "note",
          text: "Different conditions may apply depending on the participation category selected by the applicant and the specific terms published for each event.",
        },
      ],
    },
    {
      id: "application-processing-fees",
      title: "Application Processing Fees",
      blocks: [
        {
          type: "list",
          intro: "Application processing fees cover administrative services, including:",
          items: [
            "Receiving and processing applications.",
            "Reviewing submitted information and supporting documents.",
            "Eligibility assessment and selection procedures, where applicable.",
            "Applicant communication and administrative coordination.",
            "Maintaining application records and managing the selection process.",
          ],
        },
        {
          type: "note",
          text: "Application processing fees are non-refundable once an application has been submitted and processing has commenced, except where a refund is required by applicable law or GISL expressly agrees otherwise in writing.",
        },
        {
          type: "paragraph",
          text: "This policy applies to application-based categories, including Fully Funded, Partially Funded, and other scholarship or application categories offered by GISL.",
        },
        {
          type: "list",
          intro: "Application processing fees are not refundable merely because an applicant:",
          items: [
            "Is not selected for funding.",
            "Is placed on a waiting list.",
            "Withdraws their application.",
            "Changes their mind or becomes unavailable.",
            "Fails to obtain a visa.",
            "Misses a deadline or provides inaccurate information.",
            "Is unable to travel for personal, financial, or other external reasons.",
          ],
        },
        {
          type: "paragraph",
          text: "Payment of an application processing fee does not guarantee selection, scholarship funding, visa approval, travel reimbursement, accommodation, or participation unless expressly confirmed by GISL in writing.",
        },
      ],
    },
    {
      id: "fully-funded-category",
      title: "Fully Funded Category",
      blocks: [
        {
          type: "paragraph",
          text: "The Fully Funded category is subject to an application and selection process. Submission of an application does not guarantee selection.",
        },
        {
          type: "paragraph",
          text: "The application processing fee is non-refundable under the conditions outlined in Section 2.",
        },
        {
          type: "paragraph",
          text: "Applicants who are not selected for the Fully Funded category are not entitled to a refund of their application processing fee solely because their application was unsuccessful.",
        },
        {
          type: "paragraph",
          text: "Coverage provided to selected delegates will be determined by the official terms of the relevant event and the individual selection confirmation.",
        },
      ],
    },
    {
      id: "partially-funded-category",
      title: "Partially Funded Category",
      blocks: [
        {
          type: "paragraph",
          text: "The Partially Funded category provides financial assistance according to the terms announced for the relevant event.",
        },
        {
          type: "paragraph",
          text: "The application processing fee is non-refundable under Section 2. Applicants who are not selected for partial funding are not entitled to a refund solely because they did not receive a scholarship.",
        },
        {
          type: "paragraph",
          text: "Any scholarship discount, covered expense, or remaining participation fee will be communicated through the official event information or selection correspondence.",
        },
      ],
    },
    {
      id: "direct-entrance-and-self-funded-participation",
      title: "Direct Entrance and Self-Funded Participation",
      blocks: [
        {
          type: "paragraph",
          text: "Direct Entrance and other self-funded participation options may be offered for specific GISL events.",
        },
        {
          type: "paragraph",
          text: "Where Direct Entrance is advertised, participation is confirmed according to the published payment terms and successful completion of the required registration process.",
        },
        {
          type: "paragraph",
          text: "Unless expressly stated in writing, airfare, visa fees, personal expenses, and other costs not included in the published package remain the participant's responsibility.",
        },
        {
          type: "paragraph",
          text: "Participation and package fees are subject to the event-specific cancellation terms and any applicable statutory rights. A fee described as non-refundable may be retained only to the extent permitted by applicable law.",
        },
      ],
    },
    {
      id: "forum-access-and-other-participation-packages",
      title: "Forum Access and Other Participation Packages",
      blocks: [
        {
          type: "paragraph",
          text: "Forum Access and other event packages may provide access to designated sessions, conference activities, or specified services.",
        },
        {
          type: "paragraph",
          text: "The services included in each package will be described in the relevant event information.",
        },
        {
          type: "paragraph",
          text: "Cancellation and refund eligibility will depend on the package purchased, the services already provided, the applicable event-specific terms, and relevant legal requirements.",
        },
      ],
    },
    {
      id: "invitation-letters-and-visa-support",
      title: "Invitation Letters and Visa Support",
      blocks: [
        {
          type: "paragraph",
          text: "Where GISL provides invitation letters or visa-related supporting documentation, applicants must provide accurate and complete information.",
        },
        {
          type: "note",
          text: "Visa support does not constitute a guarantee of visa approval. Decisions regarding visa issuance remain with the relevant authorities.",
        },
        {
          type: "paragraph",
          text: "Where a document preparation or invitation letter service is offered separately, any applicable cancellation and refund terms will be communicated before payment. Fees for services already performed may be retained to the extent permitted by applicable law.",
        },
        {
          type: "paragraph",
          text: "Visa refusal, failure to travel, or a delay in visa processing does not automatically entitle an applicant to a refund. Any request will be assessed under the applicable event terms and legal requirements.",
        },
        {
          type: "paragraph",
          text: "Government visa fees and other third-party charges are not refundable by GISL where they have been paid to and retained by the relevant third party.",
        },
      ],
    },
    {
      id: "participation-fee-cancellation-schedule",
      title: "Participation Fee Cancellation Schedule",
      blocks: [
        {
          type: "schedule",
          intro:
            "Where an event offers an eligible, separately identifiable participation fee and does not publish a different event-specific cancellation policy, the following schedule may apply:",
          rows: [
            {
              label: "45 or more days before the event",
              text: "Eligible for a refund or credit of the participation fee, subject to applicable deductions and legal requirements.",
            },
            {
              label: "30-44 days before the event",
              text: "Up to 50% of the eligible participation fee may be retained as a cancellation charge.",
            },
            {
              label: "15-29 days before the event",
              text: "Up to 75% of the eligible participation fee may be retained as a cancellation charge.",
            },
            {
              label: "Fewer than 15 days before the event",
              text: "The participation fee may be non-refundable, subject to applicable law and the circumstances of the cancellation.",
            },
          ],
        },
        { type: "note", text: "Application processing fees remain subject to Section 2." },
        {
          type: "paragraph",
          text: "This schedule does not automatically apply to scholarship application fees, airfare purchases, third-party services, or packages advertised under separate terms. The applicable cancellation terms must be communicated before payment.",
        },
      ],
    },
    {
      id: "refund-method-and-processing",
      title: "Refund Method and Processing",
      blocks: [
        {
          type: "paragraph",
          text: "Approved refunds will ordinarily be returned through the original payment method where reasonably possible.",
        },
        {
          type: "paragraph",
          text: "Where appropriate and agreed to by the participant, GISL may offer a credit toward a future eligible event instead of a monetary refund, subject to the applicable terms.",
        },
        {
          type: "paragraph",
          text: "Any credit voucher will specify its validity period, eligible programmes, transferability, and redemption conditions.",
        },
        {
          type: "paragraph",
          text: "Processing times may vary depending on the payment provider, bank, currency conversion, and verification requirements. GISL will communicate the expected processing period when a refund is approved.",
        },
      ],
    },
    {
      id: "refund-request-procedure",
      title: "Refund Request Procedure",
      blocks: [
        {
          type: "contact",
          intro: "Participants requesting a refund must contact GISL through its official email address:",
          organization: "Global Institute for Sustainable Leadership (GISL)",
          email: SITE_EMAIL,
          subject: "Refund Request - [Event Name]",
        },
        {
          type: "list",
          intro: "Please include:",
          items: [
            "Full name.",
            "Registered email address.",
            "Event name and participation category.",
            "Payment reference or receipt.",
            "Reason for the request.",
            "Supporting documents, where relevant.",
          ],
        },
        {
          type: "paragraph",
          text: "GISL will review the request and respond according to the applicable event terms and relevant legal requirements. Incomplete requests may require additional information.",
        },
      ],
    },
    {
      id: "event-changes-or-cancellation-by-gisl",
      title: "Event Changes or Cancellation by GISL",
      blocks: [
        {
          type: "paragraph",
          text: "GISL may make reasonable changes to an event's programme, speakers, schedule, venue, accommodation arrangements, or activities when necessary.",
        },
        {
          type: "paragraph",
          text: "Where a change materially affects the advertised event or GISL cancels the event, GISL will communicate the available options in accordance with the published event terms and applicable law.",
        },
        {
          type: "paragraph",
          text: "Where a monetary refund is legally required, it will be handled accordingly. Any alternative event, credit, or rescheduling arrangement will be offered on clearly communicated terms.",
        },
      ],
    },
    {
      id: "force-majeure",
      title: "Force Majeure",
      blocks: [
        {
          type: "paragraph",
          text: "Events may be affected by circumstances beyond GISL’s reasonable control, including natural disasters, severe weather, public health emergencies, government restrictions, armed conflict, civil unrest, border closures, and other major disruptions.",
        },
        {
          type: "paragraph",
          text: "GISL will communicate significant disruptions and consider appropriate arrangements based on the circumstances, the services already provided, third-party commitments, event-specific terms, and applicable law.",
        },
        {
          type: "note",
          text: "This section does not exclude any refund or other rights that cannot lawfully be excluded.",
        },
      ],
    },
    {
      id: "travel-and-airfare-reimbursement",
      title: "Travel and Airfare Reimbursement for Fully Funded Delegates",
      blocks: [
        {
          type: "paragraph",
          text: "Where an event explicitly provides airfare reimbursement for selected Fully Funded delegates, the reimbursement arrangements will be communicated in the official selection confirmation and event instructions.",
        },
        {
          type: "list",
          intro: "Unless otherwise stated in writing:",
          items: [
            "Selected delegates are responsible for booking their own eligible round-trip economy airfare.",
            "Eligible airfare costs will be reimbursed according to the event's published arrangements and verification requirements.",
            "For the World Sustainability Forum 2027, the announced arrangement is reimbursement in cash at the event, subject to eligibility and verification.",
            "Delegates must retain their flight tickets, receipts, boarding passes, and other requested travel documentation.",
            "Visa fees, travel insurance, excess baggage, upgrades, personal travel, and other incidental expenses are not covered unless expressly stated.",
          ],
        },
        {
          type: "paragraph",
          text: "Airfare reimbursement is available only to delegates whose selection confirmation expressly includes this benefit. It is not available to unsuccessful applicants or participants registered under other categories unless otherwise confirmed in writing.",
        },
        {
          type: "note",
          text: "Delegates should obtain written confirmation of the applicable airfare eligibility and requirements before purchasing tickets.",
        },
      ],
    },
    {
      id: "currency-and-payment-charges",
      title: "Currency and Payment Charges",
      blocks: [
        {
          type: "paragraph",
          text: "Payments must be made using the payment methods and currency specified for the relevant event.",
        },
        {
          type: "paragraph",
          text: "Participants are responsible for checking the final amount before completing payment. Currency conversion differences, exchange-rate fluctuations, and bank or payment-provider charges may apply.",
        },
        {
          type: "paragraph",
          text: "Any approved refund will be calculated according to the amount received by GISL and the applicable refund terms, subject to any requirements imposed by law.",
        },
      ],
    },
    {
      id: "fraud-misrepresentation-and-payment-disputes",
      title: "Fraud, Misrepresentation, and Payment Disputes",
      blocks: [
        {
          type: "paragraph",
          text: "GISL may investigate suspected fraudulent applications, false supporting documents, misuse of issued documents, or other material misrepresentations.",
        },
        {
          type: "paragraph",
          text: "Where appropriate and lawful, GISL may suspend or cancel participation, request additional verification, or take further action under its published terms.",
        },
        {
          type: "paragraph",
          text: "Participants are encouraged to contact GISL directly to resolve payment concerns before initiating a payment dispute. Nothing in this policy limits any rights available to participants under applicable law or payment-provider rules.",
        },
      ],
    },
    {
      id: "policy-updates",
      title: "Policy Updates",
      blocks: [
        {
          type: "paragraph",
          text: "GISL may update this policy when operational requirements or applicable laws change. The current version will be published on the official website.",
        },
        {
          type: "paragraph",
          text: "Changes will apply in accordance with applicable law and the terms governing the relevant transaction. Updates will not retrospectively remove rights already acquired by participants.",
        },
      ],
    },
    {
      id: "contact-information",
      title: "Contact Information",
      blocks: [
        {
          type: "contact",
          organization: "Global Institute for Sustainable Leadership (GISL)",
          email: SITE_EMAIL,
        },
      ],
    },
  ],
  closing: [
    "By submitting an application or registering for a GISL programme, participants acknowledge that they have been given access to the applicable terms and conditions and this Refund and Cancellation Policy.",
    "Nothing in this policy is intended to exclude or restrict any consumer rights or other legal protections that cannot lawfully be excluded or restricted.",
  ],
};
