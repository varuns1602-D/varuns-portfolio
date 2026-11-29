import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { EDUCATION } from "../../constants";

const Education = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap
        .timeline({ defaults: { ease: "none" } })
        .from(
          sectionRef.current.querySelectorAll(".staggered-reveal"),
          { opacity: 0, duration: 0.5, stagger: 0.5 },
          "<"
        );

      ScrollTrigger.create({
        trigger: sectionRef.current.querySelector(".education-wrapper"),
        start: "100px bottom",
        end: "center center",
        scrub: 0,
        animation: tl,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="education"
      aria-label="Education"
      className="w-full relative select-none mt-24"
    >
      <div className="section-container py-16 flex flex-col justify-center">
        <div className="flex flex-col education-wrapper">
          <div className="flex flex-col">
            <p className="uppercase tracking-widest text-gray-light-1 staggered-reveal">
              EDUCATION
            </p>
            <h2 className="text-6xl mt-2 font-medium text-gradient w-fit staggered-reveal">
              Education
            </h2>
            <p className="text-[1.65rem] font-medium md:max-w-lg w-full mt-2 staggered-reveal">
              Academic background and core computer science coursework.
            </p>
          </div>

          <div className="mt-10 rounded-2xl border border-gray-dark-1 bg-gray-dark-4 p-6 sm:p-10 staggered-reveal">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div>
                <h3 className="text-2xl sm:text-3xl font-semibold text-white">
                  {EDUCATION.degree} in {EDUCATION.branch}
                </h3>
                <p className="text-lg sm:text-xl text-indigo-light font-medium mt-2">
                  {EDUCATION.institution}
                </p>
                <p className="text-base text-gray-light-2 mt-1">
                  {EDUCATION.university}
                </p>
              </div>
              <div className="font-mono text-sm sm:text-base text-gray-light-3 md:text-right shrink-0">
                <p>{EDUCATION.duration}</p>
                <p className="mt-1">{EDUCATION.location}</p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-dark-1">
              <h4 className="uppercase tracking-widest text-gray-light-2 font-medium text-sm mb-4">
                RELEVANT COURSEWORK
              </h4>
              <ul className="flex flex-wrap gap-3">
                {EDUCATION.coursework.map((course) => (
                  <li
                    key={course}
                    className="font-mono text-sm sm:text-base text-gray-light-1 bg-gray-dark-5 border border-gray-dark-1 rounded-lg px-4 py-2"
                  >
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
