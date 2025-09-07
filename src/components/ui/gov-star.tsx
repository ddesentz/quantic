import { invert01 } from "@/lib/utils";

export function GovStar({ percentage }: { percentage: number }) {
  const value = invert01(percentage);
  return (
    <svg viewBox="0 0 165.41 168.12" className="rotate-90">
      <defs>
        <filter
          id={`fill-${value}`}
          primitiveUnits="objectBoundingBox"
          x="0%"
          y="0%"
          width="100%"
          height="100%"
        >
          <feFlood
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            floodColor="#de6346"
          />
          <feOffset dy={value} />
          <feComposite operator="in" in2="SourceGraphic" />
          <feComposite operator="over" in2="SourceGraphic" />
        </filter>
      </defs>
      <path
        filter={`url(#fill-${value})`}
        d="M82.38,0H81A95.07,95.07,0,0,1,0,82.82v2.12a95.05,95.05,0,0,1,81,83.18h1.31a94.77,94.77,0,0,1,83.1-83.56V83.17A94.71,94.71,0,0,1,82.38,0Z"
        transform="translate(0.03)"
        className="fill-accent-foreground"
      />
    </svg>
  );
}
