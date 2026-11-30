import { FadeIn } from "@/components/FadeIn";
import { siteConfig } from "@/config/siteConfig";

export function FAQ() {
  return (
    <section id="faq" className="bg-[#faf6f0] px-5 py-24 text-[#3b2d23] md:px-10 md:py-32">
      <div className="mx-auto grid max-w-[1280px] gap-12 text-center md:grid-cols-[.7fr_1.3fr] md:gap-24 md:text-left">
        <FadeIn>
          <span className="editorial-label">{siteConfig.copy.faqEyebrow}</span>
          <h2 className="section-title mt-5">{siteConfig.copy.faqTitle}</h2>
          <p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-[#6a5b4e] md:mx-0">{siteConfig.copy.faqIntro}</p>
        </FadeIn>
        <FadeIn delay={.08}>
          <div className="grid gap-4 sm:grid-cols-2">
            {siteConfig.faq.map((item, index) => (
              <article
                key={item.question}
                className="flex h-full flex-col border border-[#a77b4b]/25 bg-[#fffdf9] px-6 py-7 text-center shadow-[0_8px_24px_rgba(59,45,35,0.035)] transition-transform duration-200 hover:-translate-y-0.5 md:px-7 md:text-left"
              >
                <span className="mb-4 font-mono text-[10px] tracking-[0.18em] text-[#a77b4b]">0{index + 1}</span>
                <h3 className="display-serif text-xl leading-snug md:text-2xl">{item.question}</h3>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-[1.85] text-[#6a5b4e] md:mx-0">{item.answer.replaceAll("{deadline}", siteConfig.campaignDeadline)}</p>
              </article>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
