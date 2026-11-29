import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { ACHIEVEMENTS } from "../../constants";

const TrophyIcon = () => (
  <svg
    className="w-7 h-7 shrink-0"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#FBBF24"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </svg>
);

const MedalIcon = () => (
  <svg
    className="w-7 h-7 shrink-0"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#9F55FF"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15" />
    <path d="M11 12 5.12 2.2" />
    <path d="m13 12 5.88-9.8" />
    <path d="M8 7h8" />
    <circle cx="12" cy="17" r="5" />
    <path d="M12 18v-2h-.5" />
  </svg>
);

const Achievements = () => {
  const sectionRef = useRef(null);
  const [previewItem, setPreviewItem] = useState(null);

  useLayoutEffect(() => {
    const wrapper = sectionRef.current?.querySelector(".achievements-wrapper");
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
      // Keep cards visible if GSAP ScrollTrigger fails to initialize
    }

    return () => ctx?.revert();
  }, []);

  useEffect(() => {
    if (!previewItem) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setPreviewItem(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewItem]);

  return (
    <section
      ref={sectionRef}
      id="achievements"
      aria-label="Awards and Achievements"
      className="w-full relative select-none mt-44"
    >
      <div className="section-container py-16 flex flex-col justify-center">
        <div className="flex flex-col achievements-wrapper">
          <div className="flex flex-col">
            <p className="uppercase tracking-widest text-gray-light-1 staggered-reveal">
              AWARDS &amp; ACHIEVEMENTS
            </p>
            <h2 className="text-6xl mt-2 font-medium text-gradient w-fit staggered-reveal">
              Awards &amp; Achievements
            </h2>
            <p className="text-[1.65rem] font-medium md:max-w-lg w-full mt-2 staggered-reveal">
              Recognitions and milestones throughout my engineering journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            {ACHIEVEMENTS.map((item) => {
              const isGold = item.accent === "gold";
              const hasCertificate = Boolean(item.certificate);
              const hasPhotos = Boolean(item.photos && item.photos.length > 0);

              return (
                <article
                  key={item.id}
                  className="staggered-reveal rounded-2xl border bg-gray-dark-4 p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
                  style={{
                    borderColor: isGold
                      ? "rgba(251, 191, 36, 0.35)"
                      : "rgba(159, 85, 255, 0.35)",
                    boxShadow: isGold
                      ? "0 0 32px -14px rgba(251, 191, 36, 0.22)"
                      : "0 0 32px -14px rgba(112, 0, 255, 0.25)",
                  }}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center border shrink-0"
                        style={{
                          backgroundColor: isGold
                            ? "rgba(251, 191, 36, 0.1)"
                            : "rgba(112, 0, 255, 0.14)",
                          borderColor: isGold
                            ? "rgba(251, 191, 36, 0.3)"
                            : "rgba(159, 85, 255, 0.35)",
                        }}
                      >
                        {item.icon === "trophy" ? <TrophyIcon /> : <MedalIcon />}
                      </div>

                      <div className="flex flex-wrap items-center justify-end gap-2">
                        <span
                          className="font-mono text-xs uppercase tracking-wider px-3 py-1 rounded-full border"
                          style={{
                            color: isGold ? "#FBBF24" : "#9F55FF",
                            backgroundColor: isGold
                              ? "rgba(251, 191, 36, 0.1)"
                              : "rgba(112, 0, 255, 0.14)",
                            borderColor: isGold
                              ? "rgba(251, 191, 36, 0.35)"
                              : "rgba(159, 85, 255, 0.4)",
                          }}
                        >
                          {item.recognition}
                        </span>
                        <span className="font-mono text-xs px-3 py-1 rounded-full bg-gray-dark-5 border border-gray-dark-1 text-gray-light-3">
                          {item.date}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-semibold text-white mt-5 leading-snug">
                      {item.title}
                    </h3>

                    {item.organisation && (
                      <p
                        className="text-base sm:text-lg font-medium mt-2"
                        style={{ color: isGold ? "#FCD34D" : "#9F55FF" }}
                      >
                        {item.organisation}
                      </p>
                    )}

                    <p className="text-sm sm:text-base text-gray-light-2 leading-relaxed mt-4">
                      {item.description}
                    </p>
                  </div>

                  {(hasCertificate || hasPhotos) && (
                    <div className="flex flex-wrap items-center gap-3 mt-6 pt-5 border-t border-gray-dark-1">
                      {hasCertificate &&
                        (item.certificate.toLowerCase().endsWith(".pdf") ? (
                          <a
                            href={item.certificate}
                            target="_blank"
                            rel="noreferrer"
                            className="link inline-flex items-center font-mono text-xs sm:text-sm text-white bg-gray-dark-5 hover:bg-gray-dark-3 border border-gray-dark-1 rounded-lg px-4 py-2 transition-colors duration-200"
                          >
                            View Certificate
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              setPreviewItem({
                                title: `${item.title} — Certificate`,
                                images: [item.certificate],
                              })
                            }
                            className="link cursor-none font-mono text-xs sm:text-sm text-white bg-gray-dark-5 hover:bg-gray-dark-3 border border-gray-dark-1 rounded-lg px-4 py-2 transition-colors duration-200"
                          >
                            View Certificate
                          </button>
                        ))}
                      {hasPhotos && (
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewItem({
                              title: `${item.title} — Event Gallery`,
                              images: item.photos,
                            })
                          }
                          className="link cursor-none font-mono text-xs sm:text-sm text-gray-light-1 bg-gray-dark-5 hover:bg-gray-dark-3 border border-gray-dark-1 rounded-lg px-4 py-2 transition-colors duration-200"
                        >
                          View Photos ({item.photos.length})
                        </button>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {previewItem && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="bg-gray-dark-4 border border-gray-dark-1 rounded-2xl max-w-3xl w-full p-6 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <h4 className="text-xl font-semibold text-white">
                {previewItem.title}
              </h4>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="link cursor-none font-mono text-sm text-gray-light-2 hover:text-white px-3 py-1 rounded-lg border border-gray-dark-1"
              >
                Close
              </button>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {previewItem.images.map((src, idx) => (
                <div
                  key={src}
                  className="rounded-xl overflow-hidden border border-gray-dark-1 bg-gray-dark-5"
                >
                    <Image
                    src={src}
                    alt={`${previewItem.title} ${idx + 1}`}
                    width={1200}
                    height={800}
                    className="w-full h-auto max-h-[75vh] object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Achievements;
