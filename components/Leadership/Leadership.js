import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { LEADERSHIP_VOLUNTEERING } from "../../constants";

const UsersIcon = () => (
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
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const AwardIcon = () => (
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
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
  </svg>
);

const Leadership = () => {
  const sectionRef = useRef(null);
  const [previewItem, setPreviewItem] = useState(null);

  useLayoutEffect(() => {
    const wrapper = sectionRef.current?.querySelector(".leadership-wrapper");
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
      id="leadership"
      aria-label="Leadership and Volunteering"
      className="w-full relative select-none mt-44"
    >
      <div className="section-container py-16 flex flex-col justify-center">
        <div className="flex flex-col leadership-wrapper">
          <div className="flex flex-col">
            <p className="uppercase tracking-widest text-gray-light-1 staggered-reveal">
              LEADERSHIP &amp; VOLUNTEERING
            </p>
            <h2 className="text-6xl mt-2 font-medium text-gradient w-fit staggered-reveal">
              Leadership &amp; Volunteering
            </h2>
            <p className="text-[1.65rem] font-medium md:max-w-lg w-full mt-2 staggered-reveal">
              Student leadership, event execution, and conference volunteering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            {LEADERSHIP_VOLUNTEERING.map((item) => {
              const hasCertificate = Boolean(item.certificate);
              const hasPhotos = Boolean(item.photos && item.photos.length > 0);

              return (
                <article
                  key={item.id}
                  className="staggered-reveal rounded-2xl border border-indigo-light/35 bg-gray-dark-4 p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-indigo-light/70"
                  style={{
                    boxShadow: "0 0 32px -14px rgba(112, 0, 255, 0.25)",
                  }}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center border shrink-0"
                        style={{
                          backgroundColor: "rgba(112, 0, 255, 0.14)",
                          borderColor: "rgba(159, 85, 255, 0.35)",
                        }}
                      >
                        {item.icon === "users" ? <UsersIcon /> : <AwardIcon />}
                      </div>

                      <div className="flex flex-wrap items-center justify-end gap-2">
                        {item.milestone && (
                          <span className="font-mono text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-indigo-dark/40 border border-indigo-light/60 text-white">
                            {item.milestone}
                          </span>
                        )}
                        {item.recognition && (
                          <span className="font-mono text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-indigo-dark/30 border border-indigo-light/50 text-indigo-light">
                            {item.recognition}
                          </span>
                        )}
                        <span className="font-mono text-xs px-3 py-1 rounded-full bg-gray-dark-5 border border-gray-dark-1 text-gray-light-3">
                          {item.date}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-semibold text-white mt-5 leading-snug">
                      {item.role}
                    </h3>

                    <p className="text-base sm:text-lg text-indigo-light font-medium mt-2">
                      {item.organisation}
                      {item.location ? ` · ${item.location}` : ""}
                    </p>

                    {item.event && (
                      <p className="text-sm sm:text-base text-gray-light-1 font-medium mt-3 leading-relaxed">
                        {item.event}
                      </p>
                    )}

                    {item.description && (
                      <p className="text-sm sm:text-base text-gray-light-2 leading-relaxed mt-3">
                        {item.description}
                      </p>
                    )}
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
                                title: `${item.organisation} — Certificate`,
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
                              title: `${item.organisation} — Event Photos`,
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

export default Leadership;
