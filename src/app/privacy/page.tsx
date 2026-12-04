import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";
import { CONTACT_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy — NIRVAECO",
  description: "How NIRVAECO handles distributor enquiries, contact details, and website analytics.",
};

export default function PrivacyPage() {
  return (
    <LegalLayout
      eyebrow="Legal · Privacy"
      lead="Privacy"
      em="Policy."
      updated="December 2026"
      summary="How NIRVAECO collects, uses, and protects business contact information shared through direct distributor and buyer enquiries."
    >
      <section className="legal-sec">
        <span className="mono">01 · Information we collect</span>
        <h2>Business &amp; enquiry details</h2>
        <p>
          When you contact NIRVAECO by email or telephone regarding sugarcane bagasse tableware,
          product samples, or regional distribution, we only receive the contact details and order
          requirements you voluntarily share—such as your name, company name, email address, phone
          number, shipping destination, and SKU quantities.
        </p>
      </section>

      <section className="legal-sec">
        <span className="mono">02 · How we use information</span>
        <h2>Responding to trade &amp; supply requests</h2>
        <p>
          We use your enquiry details strictly to prepare quotations, coordinate sample dispatches
          from our Ankleshwar, Gujarat facility, verify commercial order specifications, and provide
          customer support. We do not sell, rent, or trade your business contact details to third
          parties.
        </p>
      </section>

      <section className="legal-sec">
        <span className="mono">03 · Data retention &amp; security</span>
        <h2>Safeguarding your correspondence</h2>
        <p>
          Trade correspondence and order records are retained only for as long as necessary to
          fulfill commercial relationships and comply with applicable Indian tax and export-import
          regulations. Access is restricted to authorized NIRVAECO team members handling sales,
          logistics, and quality assurance.
        </p>
      </section>

      <section className="legal-sec">
        <span className="mono">04 · Your rights &amp; contact</span>
        <h2>Updating or removing your details</h2>
        <p>
          You may request access to, correction of, or deletion of your contact records at any time
          by emailing{" "}
          <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a> or calling{" "}
          <a href={CONTACT_INFO.phoneHref}>{CONTACT_INFO.phoneDisplay}</a> ({CONTACT_INFO.locationShort}).
        </p>
      </section>
    </LegalLayout>
  );
}
