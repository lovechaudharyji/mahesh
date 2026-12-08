import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for the Positronics Innovation Pvt. Ltd. website — how enquiry information is collected, used, stored and protected.",
  alternates: { canonical: "/privacy" },
};

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-line pt-8 first:border-t-0 first:pt-0">
      <h2 className="text-xl font-bold text-navy sm:text-2xl">{title}</h2>
      <div className="prose-brand mt-4 space-y-4 text-[14.5px]">{children}</div>
    </section>
  );
}

export default function PrivacyPolicyPage() {
  const contactLine = site.email ? (
    <a href={`mailto:${site.email}`} className="font-semibold text-green hover:text-navy">
      {site.email}
    </a>
  ) : (
    <span className="font-semibold text-ink">the contact channel published on the Contact page</span>
  );

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="This policy explains what information the Positronics Innovation website collects, how it is used, and the choices available to you."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="mx-auto max-w-3xl space-y-8">
            <p className="text-[13px] text-muted">
              This policy applies to the website operated by {site.name}. By using the website you
              agree to the practices described here.
            </p>

            <Section id="information-we-collect" title="Information We Collect">
              <p>
                The website collects information that you voluntarily provide through the enquiry
                form. Depending on the fields you complete, this may include your name, company name,
                business email address, phone number, country, industry, waste category, estimated
                quantity, project location, project type and any message you submit.
              </p>
              <p>
                We do not require you to create an account, and we do not sell personal information.
              </p>
            </Section>

            <Section id="how-we-use-information" title="How We Use Information">
              <p>
                Information submitted through the enquiry form is used solely to respond to your
                enquiry, evaluate the technical fit of your project, and communicate with you about
                plasma gasification, waste-to-energy, waste-to-hydrogen and related solutions.
              </p>
              <p>We may also use the information to:</p>
              <ul className="list-disc space-y-2 pl-5 text-muted">
                <li>respond to requests for technical or commercial discussions;</li>
                <li>maintain records of project enquiries and correspondence; and</li>
                <li>comply with applicable legal or regulatory obligations.</li>
              </ul>
            </Section>

            <Section id="legal-basis" title="Basis for Processing">
              <p>
                We process enquiry information on the basis of your consent, which you provide by
                submitting the form, and on the basis of our legitimate interest in responding to
                business enquiries addressed to us.
              </p>
            </Section>

            <Section id="sharing" title="How Information Is Shared">
              <p>
                Enquiry information is transmitted to the backend system configured to receive it.
                Depending on deployment, this may include a customer relationship management (CRM)
                system, an email or a business messaging service configured by the site owner.
              </p>
              <p>
                We do not sell, rent or trade personal information. Information may be disclosed only
                where required by law or where necessary to operate and secure the website.
              </p>
            </Section>

            <Section id="cookies" title="Cookies and Analytics">
              <p>
                This website does not set advertising or tracking cookies of its own. If the site
                owner enables third-party analytics or embedded content, those services may set their
                own cookies, governed by their respective policies.
              </p>
            </Section>

            <Section id="retention" title="Data Retention">
              <p>
                Enquiry information is retained only for as long as necessary to respond to your
                enquiry and to maintain related business records, after which it is deleted or
                anonymised in line with applicable requirements.
              </p>
            </Section>

            <Section id="security" title="Security">
              <p>
                We take reasonable technical and organisational measures to protect information
                submitted through the website. No method of transmission or storage over the internet
                can be guaranteed to be completely secure.
              </p>
            </Section>

            <Section id="your-rights" title="Your Choices and Rights">
              <p>
                You may request access to, correction of, or deletion of the personal information you
                have submitted. To make a request, please contact us using the details below.
              </p>
            </Section>

            <Section id="changes" title="Changes to This Policy">
              <p>
                We may update this policy from time to time. Any changes will be reflected on this
                page with an updated effective context for the website as published.
              </p>
            </Section>

            <Section id="contact" title="Contact">
              <p>
                For privacy-related questions or requests, contact {contactLine}, or write to us at
                the registered office address published on the Contact page.
              </p>
            </Section>
          </div>
        </Container>
      </section>
    </>
  );
}
