import type { Metadata } from "next";
import { hotelConfig } from "@/config/hotel";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${hotelConfig.name}, ${hotelConfig.address}.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-serif text-4xl font-semibold text-deep-green">
        Privacy Policy
      </h1>
      <p className="mt-4 text-sm text-charcoal/75">
        {hotelConfig.name} &bull; {hotelConfig.address}
      </p>

      <div className="mt-8 space-y-6 text-base leading-relaxed text-charcoal/85">
        <p>
          {hotelConfig.name} respects your privacy. This website is an
          informational website designed to help guests learn about our hotel,
          facilities, and contact our reception team.
        </p>
        <p>
          When you submit an enquiry through our contact form, we collect only
          the details you provide (such as your name, mobile number, email
          address, subject, and message) solely for the purpose of responding to
          your enquiry.
        </p>
        <p>
          We do not sell or share your personal contact information with third
          parties for marketing purposes. For any questions regarding your
          information, please contact reception at{" "}
          <a
            href={`tel:${hotelConfig.receptionPhone}`}
            className="font-medium text-forest underline"
          >
            {hotelConfig.receptionPhoneDisplay}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
