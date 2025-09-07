import { breadcrumbs } from "@/signals/navigation";
import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { positions, type IPositionJSON } from "@/signals/positions";
import { PositionCard } from "./PositionCard";
import { Input } from "../ui/input";
import { Search } from "lucide-react";
import { fuzzySearch } from "@/lib/fuzzy";
import { unwrapSignalsDeep } from "@/lib/data-processing";

export function Positions() {
  const { positionId } = useParams();
  const [searchValue, setSearchValue] = useState<string>("");

  useEffect(() => {
    breadcrumbs.value = ["Positions"];
  }, [positionId]);

  const filteredPositions = useMemo(() => {
    const jsonSignal = unwrapSignalsDeep(positions);
    return fuzzySearch<IPositionJSON>(jsonSignal, searchValue, {
      keys: ["title", "about", "responsibilites", "requirements"],
      fuzzy: {
        maxGapRatio: 1,
        maxSpanRatio: 1,
      },
    });
  }, [positions.value, searchValue]);

  return (
    <div className="flex flex-1 flex-col">
      <div className="relative mx-4">
        <Input
          className="peer w-72 pe-9 ps-9"
          placeholder="Search Positions..."
          value={searchValue}
          onChange={(e) => {
            e.preventDefault();
            setSearchValue(e.target.value);
          }}
        />
        <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50">
          <Search className="size-4 text-muted-foreground" />
        </div>
      </div>
      <div className="flex flex-col gap-4 overflow-auto p-4">
        {filteredPositions.map((pos) => {
          return (
            <Link key={pos.item.id} to={`/${pos.item.id}`}>
              <PositionCard positionResult={pos} />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
