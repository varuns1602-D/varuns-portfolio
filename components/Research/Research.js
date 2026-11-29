import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Icon } from "@/components/Icons";
import { RESEARCH_PUBLICATIONS } from "../../constants";

const Research = () => {
  const sectionRef = useRef(null);
  const [copiedId, setCopiedId] = useState(null);
  const [previewItem, setPreviewItem] = useState(null);

  useLayoutEffect(() => {
    const wrapper = sectionRef.current?.querySelector(".research-wrapper");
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
      // Keep publications visible if GSAP ScrollTrigger fails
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

  const handleCopyCitation = async (id, citation) => {
    if (!citation) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(citation);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = citation;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      // Clipboard access denied
    }
  };

  return (
    <section
      ref={sectionRef}
      id="research"
      aria-label="Research and Publications"
      className="w-full relative select-none mt-44"
    >
      <div className="section-container py-16 flex flex-col justify-center">
        <div className="flex flex-col research-wrapper">
          <div className="flex flex-col">
            <p className="uppercase tracking-widest text-gray-light-1 staggered-reveal">
              RESEARCH &amp; PUBLICATIONS
            </p>
            <h2 className="text-6xl mt-2 font-medium text-gradient w-fit staggered-reveal">
              Research &amp; Publications
            </h2>
            <p className="text-[1.65rem] font-medium md:max-w-lg w-full mt-2 staggered-reveal">
              Peer-reviewed conference and journal research contributions.
            </p>
          </div>

          <div className="flex flex-col gap-8 mt-10">
            {RESEARCH_PUBLICATIONS.map((pub) => {
              const hasCertificate = Boolean(pub.certificate);
              const hasPhotos = Boolean(pub.photos && pub.photos.length > 0);
              const hasActions = Boolean(
                pub.ieeeXploreUrl ||
                  pub.doiUrl ||
                  pub.pdfUrl ||
                  pub.citation ||
                  hasCertificate ||
                  hasPhotos
              );

              return (
                <article
                  key={pub.id}
                  className={`staggered-reveal rounded-2xl border p-6 sm:p-10 transition-colors duration-200 ${
                    pub.featured
                      ? "border-indigo-light/50 bg-gray-dark-4"
                      : "border-gray-dark-1 bg-gray-dark-4"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2.5 mb-4">
                    {pub.featured && (
                      <span className="font-mono text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-indigo-dark/40 border border-indigo-light/50 text-indigo-light">
                        Featured
                      </span>
                    )}
                    <span className="font-mono text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-gray-dark-5 border border-gray-dark-1 text-gray-light-2">
                      {pub.publisher || pub.type}
                    </span>
                    <span className="font-mono text-xs px-3 py-1 rounded-full bg-gray-dark-5 border border-gray-dark-1 text-gray-light-3">
                      {pub.role}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-semibold text-white leading-snug">
                    {pub.title}
                  </h3>

                  {pub.authors && (
                    <p className="text-sm sm:text-base text-gray-light-2 mt-3">
                      <span className="text-gray-light-4 font-mono">
                        Authors:{" "}
                      </span>
                      {pub.authors}
                    </p>
                  )}

                  <p className="text-base sm:text-lg text-indigo-light font-medium mt-2">
                    {pub.venue}
                  </p>

                  <div className="flex flex-wrap gap-x-6 gap-y-2 mt-3 font-mono text-xs sm:text-sm text-gray-light-3">
                    {pub.location && <span>Location: {pub.location}</span>}
                    {pub.year && <span>Year: {pub.year}</span>}
                    {pub.date && <span>Date: {pub.date}</span>}
                    {pub.pages && <span>Pages: {pub.pages}</span>}
                    {pub.volume && <span>Volume: {pub.volume}</span>}
                    {pub.issue && <span>Issue: {pub.issue}</span>}
                    {pub.issn && <span>ISSN: {pub.issn}</span>}
                    {pub.doi && <span>DOI: {pub.doi}</span>}
                  </div>

                  {pub.keywords && pub.keywords.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-5">
                      {pub.keywords.map((kw) => (
                        <span
                          key={kw}
                          className="font-mono text-xs text-gray-light-1 bg-gray-dark-5 border border-gray-dark-1 rounded-lg px-3 py-1.5"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  )}

                  {hasActions && (
                    <div className="flex flex-wrap items-center gap-3 mt-6 pt-6 border-t border-gray-dark-1">
                      {pub.ieeeXploreUrl && (
                        <a
                          href={pub.ieeeXploreUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="link inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-white bg-indigo-dark/80 hover:bg-indigo-dark border border-indigo-light/50 rounded-lg px-4 py-2 transition-colors duration-200"
                        >
                          <span className="w-4 h-4 flex items-center justify-center [&>svg]:w-4 [&>svg]:h-4">
                            <Icon name="external" />
                          </span>
                          <span>IEEE Xplore</span>
                        </a>
                      )}
                      {pub.doiUrl && (
                        <a
                          href={pub.doiUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="link inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-gray-light-1 bg-gray-dark-5 hover:bg-gray-dark-3 border border-gray-dark-1 rounded-lg px-4 py-2 transition-colors duration-200"
                        >
                          <span className="w-4 h-4 flex items-center justify-center [&>svg]:w-4 [&>svg]:h-4">
                            <Icon name="external" />
                          </span>
                          <span>View DOI</span>
                        </a>
                      )}
                      {pub.pdfUrl && (
                        <a
                          href={pub.pdfUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="link inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-gray-light-1 bg-gray-dark-5 hover:bg-gray-dark-3 border border-gray-dark-1 rounded-lg px-4 py-2 transition-colors duration-200"
                        >
                          <span className="w-4 h-4 flex items-center justify-center [&>svg]:w-4 [&>svg]:h-4">
                            <Icon name="external" />
                          </span>
                          <span>View PDF</span>
                        </a>
                      )}
                      {hasCertificate &&
                        (pub.certificate.toLowerCase().endsWith(".pdf") ? (
                          <a
                            href={pub.certificate}
                            target="_blank"
                            rel="noreferrer"
                            className="link inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-white bg-gray-dark-5 hover:bg-gray-dark-3 border border-gray-dark-1 rounded-lg px-4 py-2 transition-colors duration-200"
                          >
                            <span>View Certificate</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              setPreviewItem({
                                title: `${pub.title} — Certificate`,
                                images: [pub.certificate],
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
                              title: `${pub.title} — Conference Photos`,
                              images: pub.photos,
                            })
                          }
                          className="link cursor-none font-mono text-xs sm:text-sm text-gray-light-1 bg-gray-dark-5 hover:bg-gray-dark-3 border border-gray-dark-1 rounded-lg px-4 py-2 transition-colors duration-200"
                        >
                          View Photos ({pub.photos.length})
                        </button>
                      )}
                      {pub.citation && (
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyCitation(pub.id, pub.citation)
                          }
                          className="link cursor-none inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-gray-light-1 bg-gray-dark-5 hover:bg-gray-dark-3 border border-gray-dark-1 rounded-lg px-4 py-2 transition-colors duration-200"
                        >
                          <span>
                            {copiedId === pub.id ? "Copied!" : "Copy Citation"}
                          </span>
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

export default Research;
