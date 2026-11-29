import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Icon } from "@/components/Icons";

const CONTACT_CARDS = [
  {
    name: "Email",
    value: "varuns1602@gmail.com",
    href: "mailto:varuns1602@gmail.com",
    icon: "mail",
    external: false,
  },
  {
    name: "LinkedIn",
    value: "linkedin.com/in/varun-s-180a5934b",
    href: "https://linkedin.com/in/varun-s-180a5934b",
    icon: "linkedin",
    external: true,
  },
  {
    name: "GitHub",
    value: "github.com/varuns1602-D",
    href: "https://github.com/varuns1602-D",
    icon: "github",
    external: true,
  },
];

const LocationPinIcon = () => (
  <svg
    className="w-4 h-4 shrink-0 text-indigo-light"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const Contact = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const wrapper = sectionRef.current?.querySelector(".contact-wrapper");
    const items = sectionRef.current?.querySelectorAll(".staggered-reveal");
    if (!wrapper || !items?.length) return;

    let ctx;
    try {
      ctx = gsap.context(() => {
        gsap.from(items, {
          opacity: 0,
          y: 20,
          duration: 0.5,
          stagger: 0.12,
          ease: "power2.out",
          immediateRender: false,
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: wrapper,
            start: "top 85%",
            once: true,
          },
        });
      }, sectionRef);
    } catch {
      // Keep contact cards visible if GSAP ScrollTrigger fails
    }

    return () => ctx?.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-label="Contact"
      className="mt-20 sm:mt-24 w-full select-none bg-gray-dark-4 pt-16 pb-16 sm:pt-20 sm:pb-24"
    >
      <div className="section-container flex flex-col justify-center">
        <div className="contact-wrapper flex flex-col">
          <div className="flex flex-col">
            <p className="uppercase tracking-widest text-gray-light-1 staggered-reveal">
              CONTACT
            </p>
            <h2 className="text-6xl mt-2 font-medium text-gradient w-fit staggered-reveal">
              Let&apos;s Connect.
            </h2>
            <p className="text-[1.35rem] sm:text-[1.5rem] font-medium md:max-w-xl w-full mt-3 text-gray-light-2 leading-relaxed staggered-reveal">
              Open to internships, software engineering opportunities, AI/ML
              projects and research collaborations.
            </p>
            <div className="staggered-reveal inline-flex items-center gap-2 font-mono text-sm text-gray-light-3 mt-4">
              <LocationPinIcon />
              <span>Bengaluru, Karnataka, India</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {CONTACT_CARDS.map((card) => (
              <a
                key={card.name}
                href={card.href}
                target={card.external ? "_blank" : undefined}
                rel={card.external ? "noreferrer" : undefined}
                className="link staggered-reveal group rounded-2xl border border-indigo-light/30 bg-gray-dark-5 p-6 flex flex-col justify-between gap-5 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-light/70"
                style={{
                  boxShadow: "0 0 28px -14px rgba(112, 0, 255, 0.25)",
                }}
              >
                <div className="flex items-center justify-between gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center border border-indigo-light/35 text-indigo-light transition-colors duration-200 group-hover:border-indigo-light"
                    style={{ backgroundColor: "rgba(112, 0, 255, 0.14)" }}
                  >
                    <span className="w-5 h-5 flex items-center justify-center [&>svg]:w-5 [&>svg]:h-5">
                      <Icon name={card.icon} />
                    </span>
                  </div>
                  <span className="w-4 h-4 text-gray-light-4 group-hover:text-indigo-light transition-colors duration-200 [&>svg]:w-4 [&>svg]:h-4">
                    <Icon name="external" />
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {card.name}
                  </h3>
                  <p className="font-mono text-xs sm:text-sm text-gray-light-3 mt-1.5 break-all group-hover:text-gray-light-1 transition-colors duration-200">
                    {card.value}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
