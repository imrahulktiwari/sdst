import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for Sanatan Dharma Seva Trust. We respect your privacy and protect your personal data.",
};

export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-24 bg-ivory">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="font-playfair text-4xl text-navy mb-8">
          Privacy Policy
        </h1>
        <div className="prose prose-sdst max-w-none font-lora text-charcoal/80">
          <p>Effective Date: March 4, 2024</p>
          <h2>1. Introduction</h2>
          <p>
            Sanatan Dharma Seva Trust ("we", "our", or "us") is committed to
            protecting your privacy. This Privacy Policy explains how we
            collect, use, and share information about you when you visit our
            website.
          </p>

          <h2>2. Information Collection</h2>
          <p>
            We collect information you provide directly to us, such as when you
            make a donation, sign up to volunteer, or contact us. This may
            include your name, email address, phone number, and payment
            information (processed securely through third-party providers).
          </p>

          <h2>3. Use of Information</h2>
          <p>
            We use your information to process donations, send receipts,
            communicate updates about our work, and improve our services. We do
            not sell or rent your personal information to third parties.
          </p>

          <h2>4. Data Security</h2>
          <p>
            We implement appropriate technical and organizational measures to
            protect your personal data against unauthorized access or
            disclosure.
          </p>

          <h2>5. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact
            us at info@sanatanadharmaseva.org.
          </p>
        </div>
      </div>
    </div>
  );
}
