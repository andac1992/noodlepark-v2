import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const stroke = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export const BagIcon = (props: IconProps) => (
  <svg {...stroke} {...props}>
    <path d="M6 7.5h12l-1.1 12.2a1.5 1.5 0 0 1-1.5 1.3H8.6a1.5 1.5 0 0 1-1.5-1.3L6 7.5Z" />
    <path d="M9 7.5a3 3 0 0 1 6 0" />
  </svg>
);

export const CloseIcon = (props: IconProps) => (
  <svg {...stroke} {...props}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const PlusIcon = (props: IconProps) => (
  <svg {...stroke} {...props}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const MinusIcon = (props: IconProps) => (
  <svg {...stroke} {...props}>
    <path d="M5 12h14" />
  </svg>
);

export const TrashIcon = (props: IconProps) => (
  <svg {...stroke} {...props}>
    <path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l.9 12.2a1.5 1.5 0 0 0 1.5 1.3h6.2a1.5 1.5 0 0 0 1.5-1.3L17.5 7" />
  </svg>
);

export const ArrowRightIcon = (props: IconProps) => (
  <svg {...stroke} {...props}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const CheckIcon = (props: IconProps) => (
  <svg {...stroke} strokeWidth={2.6} {...props}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const RotateIcon = (props: IconProps) => (
  <svg {...stroke} {...props}>
    <path d="M3.5 12a8.5 8.5 0 0 1 14.8-5.7M20.5 12a8.5 8.5 0 0 1-14.8 5.7" />
    <path d="M18.5 2.5v4h-4M5.5 21.5v-4h4" />
  </svg>
);

export const ChiliIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden {...props}>
    <path
      fill="currentColor"
      d="M14.6 6.6c2.3.3 3.9 2.1 4 4.4.2 4.7-4.7 9.7-11.4 10.8-.8.1-1.3-.9-.6-1.4 3.5-2.7 4.7-6.3 5-9.6.2-2.5 1.1-4.4 3-4.2Z"
    />
    <path
      d="M15.1 6.7c.2-1.7 1.2-2.9 2.9-3.3"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);
