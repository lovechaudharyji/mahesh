import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/ui/CTASection";
import { ProjectsExplorer } from "@/components/sections/ProjectsExplorer";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { FieldDeployments } from "@/components/sections/FieldDeployments";
import { InternationalProjects } from "@/components/sections/InternationalProjects";
import { ContactSection } from "@/components/sections/ContactSection";
import { allProjectRecords, plasmaProjectRecords } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore plasma gasification project references, industrial and research implementations, municipal and international projects, field deployments and case studies described in the company's presentation.",
  alternates: { canonical: "/projects" },
};

const industrialRecords = plasmaProjectRecords.filter((p) => p.category === "Industrial");
const researchRecords = plasmaProjectRecords.filter((p) => p.category === "Research");

const jumpLinks = [
  { label: "Project Portfolio", href: "#portfolio" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Industrial Implementations", href: "#industrial" },
  { label: "Research Projects", href: "#research" },
  { label: "Field Deployments", href: "#deployments" },
  { label: "International Projects", href: "#international" },
];

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Project Portfolio"
        description="A consolidated view of plasma gasification references, gasification experience and municipal-scale projects described in the company's presentation — with completed and under-execution status clearly distinguished."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
      >
        <div className="flex flex-wrap gap-2.5">
          {jumpLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-[12.5px] font-medium text-white/80 transition-colors hover:border-white hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>
      </PageHero>

      {/* Project Portfolio — filterable overview */}
      <section id="portfolio" className="scroll-mt-28 bg-page py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Project Portfolio"
            title="Implementation References Across Sectors."
            description="Filter the consolidated portfolio of industrial, research and international references."
          />
          <div className="mt-12">
            <ProjectsExplorer projects={allProjectRecords} />
          </div>
          <p className="mt-6 text-[12px] leading-relaxed text-muted">
            Client names, capacities, feedstock descriptions and project status are as stated in the
            company&apos;s presentation. Additional figures or outcomes are not inferred beyond what is
            provided.
          </p>
        </Container>
      </section>

      {/* Case Studies */}
      <CaseStudies />

      {/* Industrial Implementations */}
      <section id="industrial" className="scroll-mt-28 bg-page py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Industrial Implementations"
            title="Commissioned Industrial Plasma Gasification."
            description="Named industrial references where plasma gasification was deployed for waste disposal, material recovery or syngas applications."
          />
          <div className="mt-12">
            <ProjectsExplorer projects={industrialRecords} showFilters={false} />
          </div>
        </Container>
      </section>

      {/* Research Projects */}
      <section id="research" className="scroll-mt-28 bg-white py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Research Projects"
            title="Research and Institutional Collaborations."
            description="Research-scale plasma gasification implemented with national institutions for technology development, electricity generation and syngas purification."
          />
          <div className="mt-12">
            <ProjectsExplorer projects={researchRecords} showFilters={false} />
          </div>
        </Container>
      </section>

      {/* Field Deployments */}
      <FieldDeployments />

      {/* Large-scale & International Projects */}
      <InternationalProjects />

      <CTASection
        title="Discuss a Project with Our Team"
        text="Share your waste stream, expected volumes and site conditions to evaluate the technical fit for your project."
        buttonLabel="Start a Project Conversation"
        buttonHref="/contact#enquiry"
      />

      <ContactSection />
    </>
  );
}
