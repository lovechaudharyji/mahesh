import { Mail, MapPin, Phone, Globe2, ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { site } from "@/content/site";

const mapQuery = encodeURIComponent(
  `P-184, Suren Sarkar Road, Samrat Apartments, Kolkata 700010, India`,
);

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-28 bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Start a Project Conversation"
          title="Transform Your Waste Challenges into Resource Opportunities."
          description="Connect with our team to discuss plasma gasification technology, industrial applications, plant requirements and potential waste-to-value opportunities."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.45fr]">
          <div className="flex flex-col gap-6">
            <div className="relative overflow-hidden rounded-2xl bg-navy p-6 text-white sm:p-8">
              <div className="absolute inset-0 bg-grid-dark opacity-40" aria-hidden />
              <div className="relative">
                <h3 className="text-[13px] font-semibold uppercase tracking-[0.18em] text-green-2">
                  Registered Office
                </h3>
                <address className="mt-4 flex gap-3 text-[14px] leading-relaxed not-italic text-white/85">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-green-2" aria-hidden />
                  <span>
                    <span className="font-semibold text-white">{site.name}</span>
                    <br />
                    {site.address.lines.map((line) => (
                      <span key={line}>
                        {line}
                        <br />
                      </span>
                    ))}
                  </span>
                </address>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-green-2 hover:text-white"
                >
                  Open in Google Maps
                  <ExternalLink className="size-3.5" aria-hidden />
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-page p-6 sm:p-8">
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.18em] text-muted">
                Contact Channels
              </h3>
              <ul className="mt-4 space-y-4 text-[14px]">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 size-4 shrink-0 text-green" aria-hidden />
                  {site.email ? (
                    <a href={`mailto:${site.email}`} className="font-medium text-ink hover:text-green">
                      {site.email}
                    </a>
                  ) : (
                    <span className="text-muted">Email — configurable placeholder</span>
                  )}
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 size-4 shrink-0 text-green" aria-hidden />
                  {site.phone ? (
                    <a href={`tel:${site.phone}`} className="font-medium text-ink hover:text-green">
                      {site.phone}
                    </a>
                  ) : (
                    <span className="text-muted">Phone — configurable placeholder</span>
                  )}
                </li>
              </ul>
              <div className="mt-6 flex items-start gap-3 border-t border-line pt-5 text-[13px] leading-relaxed text-muted">
                <Globe2 className="mt-0.5 size-4 shrink-0 text-green" aria-hidden />
                <span>
                  Serving municipal, industrial, infrastructure and research clients across India and
                  international markets.
                </span>
              </div>
            </div>
          </div>

          <EnquiryForm id="enquiry" />
        </div>
      </Container>
    </section>
  );
}
