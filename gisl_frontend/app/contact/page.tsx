import type { Metadata } from "next";
import PageHero from "../components/PageHero";
import ContactInfo from "../components/contact/ContactInfo";
import ContactForm from "../components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | GISL",
  description: "Get in touch with GISL. Reach out for inquiries, support, or collaboration.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        title="Contact Us"
        subtitle="For applications, participation, accommodation, travel support, partnerships, or press."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        image="/images/contact-us.png"
      />

      <section className="bg-[var(--color-bg-subtle)] py-16 lg:py-24">
        <div className="container-page flex flex-col items-start gap-12 lg:flex-row">
          <ContactInfo />
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
