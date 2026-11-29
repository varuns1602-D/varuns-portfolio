import { useEffect, useRef, useLayoutEffect } from "react";
import Typed from "typed.js";
import gsap from "gsap";
import Button from "../Button/Button";
import Profiles from "../Profiles/Profiles";
import styles from "./Hero.module.scss";
import { MENULINKS, RESUME, TYPED_STRINGS } from "../../constants";

const options = {
  strings: TYPED_STRINGS,
  typeSpeed: 50,
  startDelay: 600,
  backSpeed: 50,
  backDelay: 8000,
  loop: true,
};

const EyeIcon = () => (
  <svg
    className="w-4 h-4 shrink-0"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M2 12s3.636-7 10-7 10 7 10 7-3.636 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const DownloadIcon = () => (
  <svg
    className="w-4 h-4 shrink-0"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const Hero = ({ fadeIn }) => {
  const sectionRef = useRef(null);
  const typedElementRef = useRef(null);
  const lottieRef = useRef(null);

  useLayoutEffect(() => {
    let ctx;
    try {
      ctx = gsap.context(() => {
        gsap
          .timeline({ defaults: { ease: "none" } })
          .to(sectionRef.current, { opacity: 1, duration: 1 })
          .fromTo(
            sectionRef.current.querySelectorAll(".staggered-reveal"),
            { opacity: 0 },
            {
              opacity: 1,
              duration: 0.5,
              stagger: 0.2,
              clearProps: "opacity",
            },
            "<"
          );
      });
    } catch {
      // Keep hero content visible if GSAP fails
    }

    return () => ctx?.revert();
  }, []);

  useEffect(() => {
    const typed = new Typed(typedElementRef.current, options);

    return () => typed.destroy();
  }, [typedElementRef]);

  useEffect(() => {
    let animation;
    let cancelled = false;
    const mql = window.matchMedia("(min-width: 1024px)");

    const load = () => {
      mql.removeEventListener("change", load);
      Promise.all([
        import("lottie-web/build/player/lottie_light"),
        import("../../public/lottie/lottie.json"),
      ]).then(([{ default: lottie }, { default: animationData }]) => {
        if (cancelled || !lottieRef.current) return;
        animation = lottie.loadAnimation({
          container: lottieRef.current,
          renderer: "svg",
          loop: true,
          autoplay: true,
          animationData,
        });
      });
    };

    if (mql.matches) load();
    else mql.addEventListener("change", load);

    return () => {
      cancelled = true;
      mql.removeEventListener("change", load);
      animation?.destroy();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id={MENULINKS[0].ref}
      aria-label="Introduction"
      className="w-full flex md:items-center py-8 2xl:container mx-auto xl:px-20 md:px-12 px-4 min-h-screen relative mb-12"
      style={fadeIn ? { opacity: 0 } : undefined}
    >
      <style global jsx>
        {`
          .typed-cursor {
            font-size: 2rem;
          }
        `}
      </style>
      <div className="flex flex-col pt-32 md:pt-0 max-w-2xl select-none">
        <h5
          className={`${styles.intro} font-mono font-medium text-indigo-light staggered-reveal`}
        >
          Hi, my name is
        </h5>
        <h1 className={`${styles.heroName} text-white text-6xl font-semibold`}>
          <span className={`relative ${styles.emphasize} staggered-reveal`}>
            Varun
          </span>
          <span className="staggered-reveal"> S</span>
        </h1>
        <p>
          <span
            ref={typedElementRef}
            className="staggered-reveal text-3xl text-gray-light-3 font-mono leading-relaxed"
          />
        </p>
        <div className="staggered-reveal">
          <Profiles />
        </div>
        <div className="staggered-reveal pt-4 flex flex-wrap items-center gap-3 sm:gap-4">
          <Button href="#contact" classes="link" type="primary">
            Let&apos;s Talk
          </Button>
          <a
            href={RESUME.path}
            target="_blank"
            rel="noreferrer"
            className="link inline-flex items-center gap-2 font-mono text-sm sm:text-base font-medium text-white bg-indigo-dark/80 hover:bg-indigo-dark border border-indigo-light/60 hover:border-indigo-light rounded-lg px-5 py-2.5 transition-all duration-200 hover:-translate-y-0.5"
          >
            <EyeIcon />
            <span>View Résumé</span>
          </a>
          <a
            href={RESUME.path}
            download={RESUME.fileName}
            className="link inline-flex items-center gap-2 font-mono text-sm sm:text-base font-medium text-gray-light-1 bg-gray-dark-4 hover:bg-indigo-dark/30 border border-indigo-light/40 hover:border-indigo-light rounded-lg px-5 py-2.5 transition-all duration-200 hover:-translate-y-0.5"
          >
            <DownloadIcon />
            <span>Download CV</span>
          </a>
        </div>
      </div>
      <div
        className="absolute invisible w-4/12 bottom-1.5 lg:visible lg:right-12 2xl:right-16"
        ref={lottieRef}
      />
    </section>
  );
};

export default Hero;
