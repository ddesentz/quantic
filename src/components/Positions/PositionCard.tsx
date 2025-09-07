import { useMemo } from "react";
import { type IPositionJSON } from "@/signals/positions";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Icon } from "../ui/icon-picker";
import { Button } from "../ui/button";
import { UserPlus } from "lucide-react";
import { Separator } from "../ui/separator";
import parse from "html-react-parser";
import { colorScore } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import type { MatchResult } from "@/lib/fuzzy";
import { Link } from "react-router-dom";

const htmlStringClasses =
  "text-sm border border-input p-3 whitespace-pre-line rounded-md overflow-auto [&>ul]:list-disc [&>ul]:list-inside [&>ul]:flex [&>ul]:flex-col [&>ul>li]:pb-2 [&>h1]:text-muted-foreground [&>h1]:text-bold";

export function PositionCard({
  positionResult,
}: {
  positionResult: MatchResult<IPositionJSON>;
}) {
  const position = positionResult.item;

  const positionAverage = useMemo(() => {
    const positionScores = position.candidates.map(
      (candidate) => candidate.score
    );
    const positionSum = positionScores.reduce(
      (accumulator, currentValue) => accumulator + currentValue,
      0
    );
    return positionSum / positionScores.length;
  }, [position]);

  const renderValue = (field: string) => {
    return parse(positionResult.highlightedByField[field].highlighted);
  };

  return (
    <Card key={position.id} className="group">
      <CardHeader>
        <CardTitle className="flex flex-row items-center gap-2 text-muted-foreground group-hover:text-foreground">
          <Icon name={position.icon} />
          <p>{renderValue("title")}</p>
          <Tooltip>
            <TooltipTrigger asChild>
              <p
                className="ml-auto font-bold border rounded-md p-3"
                style={{ color: colorScore(positionAverage) }}
              >
                {positionAverage.toPrecision(2)}
              </p>
            </TooltipTrigger>
            <TooltipContent side="left" className="px-2 py-1 text-xs">
              Avgerage Candidate Score
            </TooltipContent>
          </Tooltip>
        </CardTitle>
        <div className="mt-2 flex flex-col gap-1">
          <p className="text-sm text-accent">About</p>
          <CardDescription className={htmlStringClasses}>
            {renderValue("about")}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex flex-row gap-2 max-h-60">
        <div className="flex flex-col min-w-1/2 gap-1">
          <p className="text-sm text-accent">Responsibilites</p>
          <div className={htmlStringClasses}>
            {renderValue("responsibilites")}
          </div>
        </div>
        <div className="flex flex-col min-w-1/2 gap-1">
          <p className="text-sm text-accent">Requirements</p>
          <div className={htmlStringClasses}>{renderValue("requirements")}</div>
        </div>
      </CardContent>
      <Separator className="mx-2 my-4 w-[calc(100%-16px)]!" />
      <CardFooter>
        <p className="">Candidates: {position.candidates.length}</p>
        <Link
          to={`/new-candidate?positionId=${position.id}`}
          className="ml-auto"
        >
          <Button
            variant={"outline"}
            className="bg-accent w-40 font-bold cursor-pointer md:w-60"
          >
            New Candidate <UserPlus />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
