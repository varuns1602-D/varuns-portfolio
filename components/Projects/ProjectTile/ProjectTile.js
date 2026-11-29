import { useEffect, useRef } from "react";
import Image from "next/image";
import VanillaTilt from "vanilla-tilt";
import { Icon } from "@/components/Icons";
import styles from "./ProjectTile.module.scss";
import { PROJECT_IMAGES } from "../images";

const tiltOptions = {
  max: 5,
  speed: 400,
  glare: true,
  "max-glare": 0.2,
  gyroscope: false,
};

const ProjectTile = ({ project, classes, isDesktop }) => {
  const projectCard = useRef(null);

  const {
    name,
    imageKey,
    description,
    gradient,
    githubUrl,
    liveUrl,
    researchUrl,
    metrics,
    tech,
  } = project;

  const image = PROJECT_IMAGES[imageKey];

  let additionalClasses = "";
  if (classes) {
    additionalClasses = classes;
  }

  useEffect(() => {
    const node = projectCard.current;
    VanillaTilt.init(node, tiltOptions);
    return () => node?.vanillaTilt?.destroy();
  }, []);

  return (
    <div
      className={`overflow-hidden rounded-3xl snap-start ${additionalClasses}`}
      style={{
        maxWidth: isDesktop ? "calc(100vw - 2rem)" : "calc(100vw - 4rem)",
        flex: "1 0 auto",
        WebkitMaskImage: "-webkit-radial-gradient(white, black)",
      }}
    >
      <div
        ref={projectCard}
        className={`${styles.projectTile} rounded-3xl relative p-6 sm:p-8 flex flex-col justify-between max-w-full gap-4`}
        style={{
          background: `linear-gradient(90deg, ${gradient[0]} 0%, ${gradient[1]} 100%)`,
        }}
      >
        <Image
          src="/project-bg.svg"
          alt=""
          className="absolute w-full h-full top-0 left-0 opacity-20 rounded-3xl pointer-events-none"
          fill
        />
        {image && (
          <Image
            src={image}
            alt={name}
            fill
            className={`${styles.projectImage} pointer-events-none`}
            style={{
              aspectRatio: `${image.width || 600} / ${image.height || 400}`,
            }}
          />
        )}
        <div
          className="absolute inset-0 rounded-3xl pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.65) 100%)",
          }}
        />

        <div
          className="z-10 flex flex-col gap-3 transform-gpu"
          style={{ transform: "translateZ(3rem)" }}
        >
          <h3 className="font-medium text-2xl sm:text-3xl text-white leading-snug pr-4">
            {name}
          </h3>
          {metrics && metrics.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {metrics.map((metric) => (
                <span
                  key={metric}
                  className="font-mono text-xs sm:text-sm text-white bg-black/40 border border-white/25 rounded-full px-3 py-1"
                >
                  {metric}
                </span>
              ))}
            </div>
          )}
        </div>

        <div
          className="z-10 flex flex-col gap-4 transform-gpu"
          style={{ transform: "translateZ(0.8rem)" }}
        >
          <p className="text-sm sm:text-base tracking-wide font-medium text-white/95 leading-relaxed">
            {description}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {tech.map((item) => (
              <span
                key={item}
                className="font-mono text-xs text-gray-light-1 bg-black/35 border border-white/15 rounded-md px-2.5 py-1"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="link inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-white bg-black/50 hover:bg-black/75 border border-white/30 rounded-lg px-4 py-2 transition-colors duration-200"
              >
                <span className="w-4 h-4 flex items-center justify-center [&>svg]:w-4 [&>svg]:h-4">
                  <Icon name="github" />
                </span>
                <span>GitHub</span>
              </a>
            )}
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noreferrer"
                className="link inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-white bg-indigo-dark/80 hover:bg-indigo-dark border border-indigo-light/50 rounded-lg px-4 py-2 transition-colors duration-200"
              >
                <span className="w-4 h-4 flex items-center justify-center [&>svg]:w-4 [&>svg]:h-4">
                  <Icon name="external" />
                </span>
                <span>Live Demo</span>
              </a>
            )}
            {researchUrl && (
              <a
                href={researchUrl}
                className="link inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-white bg-indigo-dark/80 hover:bg-indigo-dark border border-indigo-light/50 rounded-lg px-4 py-2 transition-colors duration-200"
              >
                <span>Research Publication</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectTile;
