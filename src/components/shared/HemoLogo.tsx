import Link from "next/link";

type HemoLogoProps = {
  light?: boolean;
  iconOnly?: boolean;
};

const HemoLogo = ({ light = false, iconOnly = false }: HemoLogoProps) => {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2 font-bold tracking-tight"
    >
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        {/* Background Rounded Square */}
        <rect
          width="36"
          height="36"
          rx="10"
          fill={light ? "rgba(255,255,255,0.14)" : "#9F1239"}
          stroke={light ? "rgba(255,255,255,0.22)" : "none"}
        />
        {/* Blood Drop Shape */}
        <path
          d="M18 7.5C18 7.5 11 15.2 11 20.5C11 24.366 14.134 27.5 18 27.5C21.866 27.5 25 24.366 25 20.5C25 15.2 18 7.5 18 7.5Z"
          fill="#FFFFFF"
        />
        {/* Minimal Pulse Cutout */}
        <path
          d="M13.5 21H15.8L17.1 18L19.1 23.2L20.4 21H22.5"
          stroke={light ? "#7A1328" : "#9F1239"}
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {!iconOnly && (
        <span
          className={`text-xl ${light ? "text-white" : "text-foreground"
            }`}
        >
          Hemo
        </span>
      )}
    </Link>
  );
};

export default HemoLogo;
