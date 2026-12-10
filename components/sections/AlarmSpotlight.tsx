import Image from "next/image";
import { Check } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { siteContent } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export default function AlarmSpotlight() {
  const {
    eyebrow,
    titleParts,
    description,
    highlights,
    image,
    imageAlt,
    ctaLabel,
    ctaHref,
    whatsappLabel,
    whatsappMessage,
  } = siteContent.sections.alarmSpotlight;

  const whatsappHref = getWhatsAppUrl(
    siteContent.sections.contact.whatsapp.number,
    whatsappMessage
  );

  return (
    <Section variant="default" className="pt-0 pb-14 md:pt-2 md:pb-20">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-card border border-line bg-surface p-5 shadow-card sm:p-8 lg:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_50%,rgba(217,35,35,0.14),transparent_55%)]"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-7 md:grid-cols-[minmax(0,300px)_1fr] md:gap-10 lg:grid-cols-[minmax(0,350px)_1fr] lg:gap-12">
              <div className="mx-auto w-full max-w-[300px] sm:max-w-[340px] md:max-w-none">
                <div className="relative aspect-square w-full overflow-hidden rounded-panel border border-line bg-black shadow-lg">
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(max-width: 768px) 340px, 350px"
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="flex flex-col items-start">
                <SectionHeading
                  eyebrow={eyebrow}
                  titleParts={titleParts}
                  intro={description}
                  align="left"
                  compact
                />

                <ul role="list" className="mt-6 flex flex-col gap-3">
                  {highlights.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand">
                        <Check
                          className="size-3.5"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="text-sm leading-snug text-foreground/90 sm:text-base">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
                  <Button
                    href={ctaHref}
                    variant="primary"
                    size="sm"
                    className="w-full sm:w-auto"
                  >
                    {ctaLabel}
                  </Button>
                  <Button
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                    size="sm"
                    icon={<FaWhatsapp className="size-4 text-brand" />}
                    className="w-full sm:w-auto"
                  >
                    {whatsappLabel}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
