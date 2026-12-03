import { FadeIn } from "@/components/FadeIn";
import { siteConfig } from "@/config/siteConfig";

export function FAQ() {
  return (
    <section id="faq" className="bg-[#f8f5ef] px-5 py-24 text-[#352015] md:px-10 md:py-12 lg:py-14 xl:py-20">
      <div className="mx-auto grid max-w-[1280px] gap-12 text-center md:grid-cols-1 md:gap-5 md:text-left">
        <FadeIn className="md:flex md:items-end md:justify-between md:gap-8">
          <div>
            <span className="editorial-label">{siteConfig.copy.faqEyebrow}</span>
            <h2 className="section-title mt-5 md:mt-2 md:!text-5xl">{siteConfig.copy.faqTitle}</h2>
          </div>
          <p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-[#63412d] md:mx-0 md:mt-0 md:max-w-md">{siteConfig.copy.faqIntro}</p>
        </FadeIn>
        <FadeIn delay={.08}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {siteConfig.faq.map((item, index) => (
              <article
                key={item.question}
                className="flex h-full flex-col border border-[#c5a16f]/40 bg-[#fcfbf8] px-6 py-7 text-center shadow-[0_8px_24px_rgba(53,32,21,0.05)] transition-transform duration-200 hover:-translate-y-0.5 md:px-5 md:py-5 md:text-left"
              >
                <span className="mb-4 font-mono text-[10px] tracking-[0.18em] text-[#8f6a3f] md:mb-2">0{index + 1}</span>
                <h3 className="display-serif text-xl leading-snug md:text-[1.22rem] md:leading-[1.2]">{item.question}</h3>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-[1.85] text-[#63412d] md:mx-0 md:mt-2.5 md:text-[13px] md:leading-[1.55]">{item.answer.replaceAll("{deadline}", siteConfig.campaignDeadline)}</p>
              </article>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
