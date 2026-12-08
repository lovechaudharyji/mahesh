import Link from "next/link";
import { ArrowRight, Compass, Home } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

const quickLinks = [
  { label: "Technology", href: "/technology" },
  { label: "Solutions", href: "/solutions" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-navy pt-28 pb-20">
      <div className="absolute inset-0 bg-grid-dark opacity-50" aria-hidden />
      <Container className="relative text-center">
        <p className="font-heading text-7xl font-extrabold tracking-tight text-green-2 sm:text-9xl">404</p>
        <h1 className="mt-4 text-2xl font-bold text-white sm:text-3xl">This page could not be found.</h1>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-white/65">
          The page you are looking for may have been moved or no longer exists. Explore our technology
          and solutions, or return to the homepage.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/" size="lg" icon={<Home className="size-4" />}>
            Back to Home
          </Button>
          <Button
            href="/contact#enquiry"
            variant="outlineLight"
            size="lg"
            icon={<ArrowRight className="size-4" />}
          >
            Talk to Our Team
          </Button>
        </div>

        <div className="mx-auto mt-12 max-w-lg border-t border-white/10 pt-8">
          <p className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-white/45">
            <Compass className="size-4" aria-hidden />
            Popular destinations
          </p>
          <ul className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-[13.5px] font-medium text-white/75 hover:text-green-2">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
