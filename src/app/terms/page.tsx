import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms and conditions for using the Sanatan Dharma Seva Trust website.",
};

export default function TermsPage() {
  return (
    <div className="pt-32 pb-24 bg-ivory">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="font-playfair text-4xl text-navy mb-8">
          Terms of Service
        </h1>
        <div className="prose prose-sdst max-w-none font-lora text-charcoal/80">
          <p>Effective Date: March 4, 2024</p>
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing or using the Sanatan Dharma Seva Trust website, you
            agree to comply with and be bound by these Terms of Service.
          </p>

          <h2>2. Use of Website</h2>
          <p>
            You agree to use the website only for lawful purposes related to
            supporting our NGO's mission. Any unauthorized use of the website or
            its content is strictly prohibited.
          </p>

          <h2>3. Donations</h2>
          <p>
            Donations made through the website are non-refundable unless
            required by law. We use secure third-party payment processors for
            all financial transactions.
          </p>

          <h2>4. Intellectual Property</h2>
          <p>
            All content on this website, including text, graphics, logos, and
            images, is the property of Sanatan Dharma Seva Trust and is
            protected by copyright laws.
          </p>

          <h2>5. Limitation of Liability</h2>
          <p>
            We are not liable for any direct or indirect damages arising from
            your use of the website or any third-party links contained herein.
          </p>

          <h2>6. Changes to Terms</h2>
          <p>
            We reserve the right to modify these terms at any time. Your
            continued use of the website constitutes acceptance of the updated
            terms.
          </p>
        </div>
      </div>
    </div>
  );
}
