import { LIFECYCLES } from "@/lib/data-processing";

export function ManagerLifeCycleBanner() {
  return (
    <section className="w-full">
      <div className="overflow-x-auto pb-2">
        <div className="flex min-w-180 items-stretch">
          {LIFECYCLES.map((lifecycle, index) => {
            return (
              <div
                key={lifecycle.stage}
                className={`relative flex h-20 flex-1 items-center justify-center border border-border px-8 text-sm font-semibold tracking-wide text-foreground ${index > 0 ? "-ml-8" : ""}`}
                style={{
                  zIndex: LIFECYCLES.length - index,
                  clipPath:
                    "polygon(0 0, calc(100% - 20px) 0, 100% 50%, calc(100% - 20px) 100%, 0 100%)",
                  backgroundColor: lifecycle.color,
                }}
              >
                <div className="flex flex-col flex-1px-4 py-2 items-center justify-center gap-2">
                  <p className="font-bold text-2xl">{lifecycle.count}</p>
                  <p className="flex text-foreground justify-center">
                    {lifecycle.stage}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
