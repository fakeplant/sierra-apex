import type { SVGProps } from "react";

type ApexIconProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

export function ApexIcon({ size = 36, ...props }: ApexIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="25.8 19.5 170.8 170.8"
      width={size}
      height={size}
      aria-hidden="true"
      {...props}
    >
      <polygon
        fill="currentColor"
        points="110.499 46.917 78.693 102.007 111.214 158.334 143.02 103.244"
      />
      <polygon
        fill="currentColor"
        points="73.229 105.893 71.618 103.104 65.981 93.341 25.816 162.91 37.089 162.91 40.31 162.91 43.531 162.91 106.148 162.91 74.839 108.682"
      />
      <polygon
        fill="currentColor"
        points="156.445 93.341 150.094 104.342 148.484 107.131 146.874 109.92 116.28 162.91 177.467 162.91 180.688 162.91 183.909 162.91 196.611 162.91"
      />
    </svg>
  );
}
