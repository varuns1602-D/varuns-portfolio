import Image from "next/image";
import { Icon } from "@/components/Icons";

const ICON_PROPS = {
  className: "w-7 h-7 shrink-0",
  viewBox: "0 0 24 24",
  fill: "none",
  strokeWidth: "1.75",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

const SkillIcon = ({ name, svg, iconKey }) => {
  if (svg) {
    return (
      <Image
        src={svg}
        alt={name}
        width={28}
        height={28}
        className="w-7 h-7 object-contain shrink-0"
      />
    );
  }

  if (iconKey === "github") {
    return (
      <span className="w-7 h-7 flex items-center justify-center text-white shrink-0 [&>svg]:w-6 [&>svg]:h-6">
        <Icon name="github" />
      </span>
    );
  }

  switch (iconKey) {
    case "python":
      return (
        <svg {...ICON_PROPS} stroke="#3776AB">
          <path d="M12 2c-3 0-3 1.5-3 3v2h6v1H7c-2.2 0-3 1.5-3 4s.8 4 3 4h2v-2.5c0-1.7 1.3-2.5 3-2.5h4c1.5 0 2.5-1 2.5-2.5V5c0-1.5-1-3-3.5-3H12z" />
          <path
            d="M12 22c3 0 3-1.5 3-3v-2H9v-1h8c2.2 0 3-1.5 3-4s-.8-4-3-4h-2v2.5c0 1.7-1.3 2.5-3 2.5H8c-1.5 0-2.5 1-2.5 2.5V19c0 1.5 1 3 3.5 3h3z"
            stroke="#FFD43B"
          />
        </svg>
      );
    case "java":
      return (
        <svg {...ICON_PROPS} stroke="#F89820">
          <path d="M6 12h9a3 3 0 0 1 0 6H6v-6z" />
          <path d="M15 13h2a2 2 0 0 1 0 4h-2" />
          <path d="M5 20h12" />
          <path d="M9 8c0-1.5 2-2 2-3.5M13 8c0-1.5 2-2 2-3.5" />
        </svg>
      );
    case "c":
      return (
        <svg {...ICON_PROPS} stroke="#659AD2">
          <polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2" />
          <path d="M15 9.5a4 4 0 1 0 0 5" />
        </svg>
      );
    case "cpp":
      return (
        <svg {...ICON_PROPS} stroke="#659AD2">
          <polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2" />
          <path d="M11 9.5a3.2 3.2 0 1 0 0 5" />
          <path d="M14.5 12h3M16 10.5v3" />
        </svg>
      );
    case "sql":
      return (
        <svg {...ICON_PROPS} stroke="#9f55ff">
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
          <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
        </svg>
      );
    case "terminal":
      return (
        <svg {...ICON_PROPS} stroke="#4EAA25">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M7 9l3 3-3 3M13 15h4" />
        </svg>
      );
    case "express":
      return (
        <svg {...ICON_PROPS} stroke="#dbdbdb">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M7 10h4M7 12h3M7 14h4M14 10l4 4M18 10l-4 4" />
        </svg>
      );
    case "flask":
      return (
        <svg {...ICON_PROPS} stroke="#dbdbdb">
          <path d="M9 3h6M10 3v5l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
          <path d="M7.5 14h9" />
        </svg>
      );
    case "streamlit":
      return (
        <svg {...ICON_PROPS} stroke="#FF4B4B">
          <path d="M12 4l8 4-8 4-8-4 8-4z" />
          <path d="M4 12l8 4 8-4M4 16l8 4 8-4" />
        </svg>
      );
    case "api":
      return (
        <svg {...ICON_PROPS} stroke="#9f55ff">
          <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14" />
        </svg>
      );
    case "tensorflow":
      return (
        <svg {...ICON_PROPS} stroke="#FF6F00">
          <path d="M12 3l8 4.5v4l-4-2.2V20l-4 2-4-2V9.3L4 11.5v-4L12 3z" />
          <path d="M12 12h4" />
        </svg>
      );
    case "keras":
      return (
        <svg {...ICON_PROPS} stroke="#D00000">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M9 7v10M9 12l6-5M11 10.5L15 17" />
        </svg>
      );
    case "neural":
      return (
        <svg {...ICON_PROPS} stroke="#9f55ff">
          <circle cx="5" cy="7" r="2" />
          <circle cx="5" cy="17" r="2" />
          <circle cx="12" cy="12" r="2" />
          <circle cx="19" cy="7" r="2" />
          <circle cx="19" cy="17" r="2" />
          <path d="M7 8l3 3M7 16l3-3M14 11l3-3M14 13l3 3" />
        </svg>
      );
    case "ml":
      return (
        <svg {...ICON_PROPS} stroke="#F7931E">
          <path d="M3 17l5-5 4 3 6-7 3 2" />
          <circle cx="8" cy="12" r="1.5" />
          <circle cx="12" cy="15" r="1.5" />
          <circle cx="18" cy="8" r="1.5" />
        </svg>
      );
    case "nlp":
      return (
        <svg {...ICON_PROPS} stroke="#9f55ff">
          <path d="M4 5h16v10H8l-4 4V5z" />
          <path d="M8 9h8M8 12h5" />
        </svg>
      );
    case "opencv":
      return (
        <svg {...ICON_PROPS} stroke="#5C3EE8">
          <circle cx="12" cy="6.5" r="3" stroke="#FF3B30" />
          <circle cx="7" cy="15.5" r="3" stroke="#34C759" />
          <circle cx="17" cy="15.5" r="3" stroke="#007AFF" />
        </svg>
      );
    case "vision":
      return (
        <svg {...ICON_PROPS} stroke="#00C4CC">
          <path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case "aws":
      return (
        <svg {...ICON_PROPS} stroke="#FF9900">
          <path d="M6.5 16h11a3.5 3.5 0 0 0 .5-6.96A5 5 0 0 0 8.2 7.6 4 4 0 0 0 6.5 16z" />
          <path d="M6 19.5c3.5 1.8 8.5 1.8 12 0" />
        </svg>
      );
    case "linux":
      return (
        <svg {...ICON_PROPS} stroke="#FCC624">
          <path d="M12 3c-2.5 0-4 2-4 5 0 1.8-.8 3.2-2 4.5-1 1.1-1 2.8 0 4 1.5 1.7 3.5 2.5 6 2.5s4.5-.8 6-2.5c1-1.2 1-2.9 0-4-1.2-1.3-2-2.7-2-4.5 0-3-1.5-5-4-5z" />
          <circle cx="10.5" cy="7.5" r="0.6" />
          <circle cx="13.5" cy="7.5" r="0.6" />
        </svg>
      );
    case "jira":
      return (
        <svg {...ICON_PROPS} stroke="#2684FF">
          <path d="M12 3l8 8-4 4-4-4-4 4-4-4 8-8z" />
          <path d="M12 13l4 4-4 4-4-4 4-4z" />
        </svg>
      );
    case "postman":
      return (
        <svg {...ICON_PROPS} stroke="#FF6C37">
          <circle cx="12" cy="12" r="9" />
          <path d="M9 15l6-6M11 9h4v4" />
        </svg>
      );
    case "vscode":
      return (
        <svg {...ICON_PROPS} stroke="#007ACC">
          <path d="M17 3l4 2v14l-4 2-9-8-4 3-1.5-1.5L7 12 2.5 9.5 4 8l4 3 9-8z" />
        </svg>
      );
    case "workflow":
      return (
        <svg {...ICON_PROPS} stroke="#9f55ff">
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <circle cx="12" cy="18" r="2.5" />
          <path d="M8.5 6h7M7.2 8.2l3.6 7.6M16.8 8.2l-3.6 7.6" />
        </svg>
      );
    case "cicd":
    default:
      return (
        <svg {...ICON_PROPS} stroke="#00ac56">
          <path d="M21 12a9 9 0 0 1-15.3 6.36" />
          <path d="M3 12a9 9 0 0 1 15.3-6.36" />
          <path d="M16 5h3v3M5 16v3h3" />
        </svg>
      );
  }
};

export default SkillIcon;
