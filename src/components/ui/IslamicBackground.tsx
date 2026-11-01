import IslamicPattern from "./IslamicPattern";

export default function IslamicBackground({
  patternId,
  showGlows = true,
}: {
  patternId: string;
  showGlows?: boolean;
}) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {showGlows && (
        <>
          <div className="absolute -top-24 -right-24 h-105 w-105 rounded-full bg-brand-subtle/60 blur-3xl" />
          <div className="absolute -bottom-32 left-10 h-90 w-90 rounded-full bg-brand-subtle/40 blur-3xl" />
        </>
      )}
      <div
        className="absolute inset-y-0 right-0 z-0 w-full
          mask-[linear-gradient(to_left,black_35%,transparent_100%)]
          [-webkit-mask-image:linear-gradient(to_left,black_35%,transparent_100%)]
          lg:w-[65%]"
      >
        <IslamicPattern id={patternId} />
      </div>
    </div>
  );
}
