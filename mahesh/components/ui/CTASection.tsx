import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function CTASection({
  title,
  text,
  buttonLabel,
  buttonHref,
  secondaryLabel,
  secondaryHref,
  variant = "green",
  className,
}: {
  title: string;
  text: string;
  buttonLabel: string;
  buttonHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  variant?: "green" | "navy";
  className?: string;
}) {
  return (
    <section className={cn(variant === "green" ? "bg-green" : "bg-navy", className)}>
      <Container className="py-14 sm:py-16">
        <Reveal className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl leading-tight font-bold text-white sm:text-3xl">{title}</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-white/85">{text}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button
              href={buttonHref}
              variant="light"
              size="lg"
              icon={<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />}
            >
              {buttonLabel}
            </Button>
            {secondaryLabel && secondaryHref && (
              <Button href={secondaryHref} variant="outlineLight" size="lg">
                {secondaryLabel}
              </Button>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
