import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { siteConfig } from "@/config/siteConfig";

export function FAQ() {
  return (
    <section id="faq" className="bg-[#faf6f0] px-5 py-24 text-[#3b2d23] md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1280px] gap-12 text-center md:grid-cols-[.7fr_1.3fr] md:gap-24 md:text-left">
        <FadeIn><span className="editorial-label">{siteConfig.copy.faqEyebrow}</span><h2 className="section-title mt-5">{siteConfig.copy.faqTitle}</h2><p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-[#6a5b4e] md:mx-0">{siteConfig.copy.faqIntro}</p></FadeIn>
        <FadeIn delay={.08}>
          <Accordion.Root type="single" collapsible className="border-t border-[#3b2d23]/20">
            {siteConfig.faq.map((item, index) => <Accordion.Item key={item.question} value={`faq-${index}`} className="border-b border-[#3b2d23]/20">
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full items-center justify-between gap-3 py-5 text-center md:gap-6 md:text-left">
                  <span className="flex flex-1 flex-col items-center gap-1 md:flex-row md:items-start md:gap-4"><span className="font-mono text-[10px] text-[#a77b4b] md:mt-1">0{index + 1}</span><span className="display-serif text-xl leading-snug md:text-2xl">{item.question}</span></span>
                  <ChevronDown size={17} className="shrink-0 text-[#a77b4b] transition-transform duration-200 group-data-[state=open]:rotate-180" strokeWidth={1.4} />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                <p className="mx-auto max-w-2xl px-2 pb-6 text-sm leading-[1.85] text-[#6a5b4e] md:mx-0 md:pl-8 md:text-left">{item.answer.replaceAll("{deadline}", siteConfig.campaignDeadline)}</p>
              </Accordion.Content>
            </Accordion.Item>)}
          </Accordion.Root>
        </FadeIn>
      </div>
    </section>
  );
}
