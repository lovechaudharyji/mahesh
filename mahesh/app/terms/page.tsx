import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing the use of the Positronics Innovation Pvt. Ltd. website, including content use, disclaimers and limitation of liability.",
  alternates: { canonical: "/terms" },
};

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-line pt-8 first:border-t-0 first:pt-0">
      <h2 className="text-xl font-bold text-navy sm:text-2xl">{title}</h2>
      <div className="prose-brand mt-4 space-y-4 text-[14.5px]">{children}</div>
    </section>
  );
}

export default function TermsPage() {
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
        title="Terms &amp; Conditions"
        description="These terms govern your use of the Positronics Innovation website and the information published on it."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]}
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="mx-auto max-w-3xl space-y-8">
            <p className="text-[13px] text-muted">
              By accessing or using this website, you agree to these terms. If you do not agree, please
              do not use the website.
            </p>

            <Section id="use-of-website" title="Use of the Website">
              <p>
                This website is provided for general information about {site.name}, its plasma
                gasification technology and related solutions. You agree to use the website lawfully
                and not to interfere with its operation or security.
              </p>
            </Section>

            <Section id="content-and-information" title="Content and Informational Purpose">
              <p>
                Technical descriptions, process diagrams, performance data, capacity figures and
                project references on this website are provided for general information and are drawn
                from the company&apos;s technology presentation.
              </p>
              <p>
                Where figures are described as indicative or as a facility concept, they are intended
                to illustrate the technology and do not constitute a guarantee of performance,
                capacity or outcome for any specific project. Actual results depend on waste
                composition, plant configuration, site conditions and operating parameters.
              </p>
            </Section>

            <Section id="no-offer" title="No Offer or Advice">
              <p>
                Nothing on this website constitutes a binding offer, engineering commitment or
                professional advice. Project scopes, technical specifications and commercial terms are
                established only through direct engagement and formal agreement between {site.name}
                and the relevant party.
              </p>
            </Section>

            <Section id="intellectual-property" title="Intellectual Property">
              <p>
                The content, branding, layout and technical materials on this website are the property
                of {site.name} or its licensors, unless otherwise stated. You may view and use the
                website for informational purposes, but you may not reproduce, distribute or republish
                its content for commercial purposes without prior written permission.
              </p>
            </Section>

            <Section id="third-party" title="Third-Party Names and Links">
              <p>
                Names of clients, institutions, agencies and other organisations are referenced for
                factual identification of project experience. Such references do not imply endorsement
                of this website. The website may contain links to third-party sites; we are not
                responsible for their content or practices.
              </p>
            </Section>

            <Section id="limitation-of-liability" title="Limitation of Liability">
              <p>
                To the fullest extent permitted by law, {site.name} shall not be liable for any
                indirect, incidental or consequential loss arising from the use of, or reliance on,
                the information published on this website.
              </p>
            </Section>

            <Section id="governing-law" title="Governing Law and Jurisdiction">
              <p>
                These terms are governed by the laws of India. Any dispute arising in connection with
                the website or these terms shall be subject to the exclusive jurisdiction of the
                competent courts at Kolkata, West Bengal.
              </p>
            </Section>

            <Section id="changes" title="Changes to These Terms">
              <p>
                We may revise these terms from time to time. Continued use of the website after
                changes are published constitutes acceptance of the revised terms.
              </p>
            </Section>

            <Section id="contact" title="Contact">
              <p>
                For questions about these terms, contact {contactLine}, or write to us at the
                registered office address published on the Contact page.
              </p>
            </Section>
          </div>
        </Container>
      </section>
    </>
  );
}
