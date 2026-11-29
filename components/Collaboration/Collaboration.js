import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Button from "../Button/Button";
import { RESUME } from "../../constants";

const Collaboration = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const wrapper = sectionRef.current?.querySelector(".collaboration-wrapper");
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
      // Keep section visible if GSAP ScrollTrigger fails
    }

    return () => ctx?.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Open to Opportunities"
      className="w-full relative select-none my-20 sm:my-24"
    >
      <div className="section-container py-12 flex flex-col">
        <div className="collaboration-wrapper relative overflow-hidden rounded-3xl border border-indigo-light/30 bg-gray-dark-4 px-6 py-14 sm:px-12 sm:py-20 text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full blur-3xl opacity-25"
            style={{
              background:
                "radial-gradient(circle, rgba(159, 85, 255, 0.7) 0%, rgba(112, 0, 255, 0) 70%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-25"
            style={{
              background:
                "radial-gradient(circle, rgba(112, 0, 255, 0.75) 0%, rgba(112, 0, 255, 0) 70%)",
            }}
          />

          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <p className="uppercase tracking-widest text-indigo-light font-mono text-xs sm:text-sm staggered-reveal">
              OPEN TO OPPORTUNITIES
            </p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl mt-3 font-medium text-gradient leading-tight staggered-reveal">
              Let&apos;s build something meaningful.
            </h2>
            <p className="text-base sm:text-lg text-gray-light-2 mt-4 leading-relaxed max-w-xl staggered-reveal">
              Open to internships, software engineering roles, AI/ML
              opportunities and research collaborations.
            </p>

            <div className="staggered-reveal mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button href="#contact" classes="link" type="primary">
                Get in Touch
              </Button>
              <a
                href={RESUME.path}
                target="_blank"
                rel="noreferrer"
                className="link inline-flex items-center gap-2 font-mono text-sm sm:text-base font-medium text-white bg-gray-dark-5 hover:bg-indigo-dark/40 border border-indigo-light/50 hover:border-indigo-light rounded-lg px-6 py-2.5 transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>View Résumé</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Collaboration;
