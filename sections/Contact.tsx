import Image from "next/image";
import { ContactForm } from "@/components/contact/ContactForm";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { SocialShare } from "@/components/ui/SocialShare";
import { contactEmail } from "@/data/contact";

/** Not in Figma — built in the same style as the rest of the page. */
export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      // scroll-mt: the top padding is smaller than the navbar on mobile
      className="page-container scroll-mt-32 pt-60 pb-80 lg:scroll-mt-12 lg:pt-100 lg:pb-140"
    >
      <SectionHeading id="contact-title" title="Contact">
        Questions, collabs or a crate for your team? Drop us a line.
      </SectionHeading>

      <div className="grid gap-56 lg:grid-cols-2 lg:gap-120">
        <div className="reveal flex flex-col gap-32">
          <a
            href={`mailto:${contactEmail}`}
            className="font-display fs-32 tracking-[-0.03em] text-white transition-colors hover:text-brand lg:fs-64"
          >
            {contactEmail}
          </a>
          <p className="max-w-464 fs-ui-16 leading-[1.5] text-white/70">
            We reply within one working day. Share NITRO with a friend who needs the boost:
          </p>
          <SocialShare className="relative" />

          {/* A can on its glow fills the space under the text, down to the
              bottom of the form card (desktop) */}
          <div aria-hidden className="relative hidden min-h-260 flex-1 lg:block">
            <div className="absolute bottom-0 -left-20 h-48 w-320 rounded-[50%] bg-brand/25 blur-2xl" />
            <Image
              src="/images/cans/can-green.png"
              alt=""
              width={327}
              height={823}
              sizes="200px"
              fetchPriority="low"
              className="absolute bottom-12 left-90 h-[calc(100%-var(--spacing)*12)] max-h-380 w-auto -rotate-12 drop-shadow-[0_30px_40px_rgba(0,0,0,0.7)]"
            />
          </div>
        </div>
        <div className="reveal">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
