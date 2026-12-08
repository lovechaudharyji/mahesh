import { Container } from "@/components/ui/Container";
import { Gallery, type GalleryItem } from "@/components/ui/Gallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { fieldDeployments } from "@/content/projects";
import { img, imgAlt } from "@/content/images";

const items: GalleryItem[] = fieldDeployments.map((d) => ({
  src: img(d.imageKey),
  alt: imgAlt(d.imageKey),
  title: d.capacity ? `${d.title} — ${d.capacity}` : d.title,
  caption: d.caption,
}));

export function FieldDeployments() {
  return (
    <section id="deployments" className="scroll-mt-28 bg-page py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Field Deployments"
          title="Technology Deployed Across Industrial and Research Environments"
        />

        <Reveal className="mt-10">
          <Gallery items={items} />
        </Reveal>

        <p className="mt-6 text-[12px] leading-relaxed text-muted">
          Imagery is representative industrial photography used for illustration. Images are not
          presented as verified photographs of specific customer sites.
        </p>
      </Container>
    </section>
  );
}
