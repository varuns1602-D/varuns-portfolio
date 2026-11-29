import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

const About1 = ({ clientHeight }) => {
  const sectionRef = useRef(null);
  const quoteRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap
        .timeline({
          defaults: { ease: "none", duration: 0.1 },
        })
        .fromTo(
          quoteRef.current.querySelector(".about-1"),
          { opacity: 0.2 },
          { opacity: 1 }
        )
        .to(quoteRef.current.querySelector(".about-1"), {
          opacity: 0.2,
          delay: 0.5,
        })
        .fromTo(
          quoteRef.current.querySelector(".about-2"),
          { opacity: 0.2 },
          { opacity: 1 },
          "<"
        )
        .to(quoteRef.current.querySelector(".about-2"), {
          opacity: 0.2,
          delay: 0.5,
        })
        .fromTo(
          quoteRef.current.querySelector(".about-3"),
          { opacity: 0.2 },
          { opacity: 1 },
          "<"
        )
        .to(quoteRef.current.querySelector(".about-3"), {
          opacity: 0.2,
          delay: 1,
        });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "center 80%",
        end: "center top",
        scrub: 0,
        animation: tl,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} aria-label="About" className="w-full relative select-none">
      <div
        className={`${
          clientHeight > 650 ? "pt-20 pb-16" : "pt-32 pb-24"
        } section-container`}
      >
        <h2
          ref={quoteRef}
          className="font-medium text-[2.70rem] md:text-6xl lg:text-[4rem] text-center"
        >
          <span className="about-1 leading-tight block">
            I&apos;m Varun S, a Computer Science and Engineering student based
            in Bengaluru, India. I&apos;m passionate about artificial
            intelligence, machine learning and full-stack development.
          </span>
          <span className="about-2 leading-tight block mt-8">
            I enjoy transforming complex problems into practical,
            technology-driven solutions. My project experience spans healthcare
            AI, emergency response platforms, financial forecasting and
            assistive technology.
          </span>
          <span className="about-3 leading-tight block mt-8">
            I&apos;m particularly interested in developing intelligent and
            scalable applications that create meaningful real-world impact. I
            continuously explore emerging technologies and strengthen my skills
            through hands-on projects, research and hackathons.
          </span>
        </h2>
      </div>
    </section>
  );
};

export default About1;
