import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";
import { CONTACT_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions — NIRVAECO",
  description: "Terms governing use of the NIRVAECO website, product specifications, and trade enquiries.",
};

export default function TermsPage() {
  return (
    <LegalLayout
      eyebrow="Legal · Terms"
      lead="Terms &"
      em="Conditions."
      updated="December 2026"
      summary="General terms governing access to the NIRVAECO website, product specification sheets, and commercial distributor enquiries."
    >
      <section className="legal-sec">
        <span className="mono">01 · Website use</span>
        <h2>Informational &amp; trade catalogue purpose</h2>
        <p>
          This website is operated by NIRVAECO (GIDC, Ankleshwar, Gujarat, India) to present our
          sugarcane bagasse food packaging range and connect with restaurants, caterers, retailers,
          and distributors. Accessing or browsing this site constitutes acceptance of these terms.
        </p>
      </section>

      <section className="legal-sec">
        <span className="mono">02 · Product specifications</span>
        <h2>Dimensions, tolerances &amp; compliance</h2>
        <p>
          Product dimensions, capacities, thermal ratings (-20°C to 220°C), and certification
          references (BRC, ISO 9001, ISO 14001, FDA food-contact alignment) are provided as standard
          manufacturing guidance. Exact tolerances, MOQ, carton counts, and pricing are confirmed in
          written proforma invoices prior to dispatch.
        </p>
      </section>

      <section className="legal-sec">
        <span className="mono">03 · Orders &amp; distribution</span>
        <h2>Quotations &amp; commercial supply</h2>
        <p>
          Enquiries submitted via email or telephone do not create a binding supply contract until a
          formal quotation is accepted and confirmed in writing by NIRVAECO. Delivery timelines,
          freight terms, and payment schedules are governed by the applicable sales agreement.
        </p>
      </section>

      <section className="legal-sec">
        <span className="mono">04 · Intellectual property &amp; contact</span>
        <h2>Brand assets &amp; governing law</h2>
        <p>
          All NIRVAECO trademarks, product photography, and copy on this website remain the
          intellectual property of NIRVAECO and may not be reproduced without prior written consent.
          These terms are governed by the laws of India. Questions may be directed to{" "}
          <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>.
        </p>
      </section>
    </LegalLayout>
  );
}
