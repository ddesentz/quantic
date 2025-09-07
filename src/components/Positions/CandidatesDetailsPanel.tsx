import { useMemo, useState } from "react";
import { Input } from "../ui/input";
import { Separator } from "../ui/separator";
import { type ICandidateJSON, type IPosition } from "@/signals/positions";
import { Download, Search, UserPlus } from "lucide-react";
import { Button } from "../ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { DataTable } from "../ui/DataTable/data-table";
import { unwrapSignalsDeep } from "@/lib/data-processing";
import { fuzzySearch, type MatchResult } from "@/lib/fuzzy";
import { Link, useNavigate } from "react-router-dom";
import { downloadComponentAsPDF } from "@/lib/pdf-export";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTableColumnHeader } from "../ui/DataTable/data-table-column-header";
import parse from "html-react-parser";
// @ts-ignore
import GovStarLogo from "@/assets/GovStarLogo.svg?react";
import { colorScore } from "@/lib/utils";
import { ResumePreview } from "../Candidate/ResumePreview";

export function CandidatesDetailPanel({ position }: { position: IPosition }) {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState<string>("");

  const filteredCandidates = useMemo(() => {
    let jsonCandidates = unwrapSignalsDeep(position.candidates.value);
    return fuzzySearch<ICandidateJSON>(jsonCandidates, searchValue, {
      keys: ["firstName", "lastName"],
      fuzzy: {
        maxGapRatio: 1,
        maxSpanRatio: 1,
      },
    });
  }, [position.candidates.value, searchValue]);

  const handleSelect = (candidate: MatchResult<ICandidateJSON>) => {
    if (candidate.item.id) {
      navigate(`/${position.id}/${candidate.item.id}`);
    }
  };

  const candidatesColumns: ColumnDef<MatchResult<ICandidateJSON>>[] = [
    {
      accessorKey: "firstName",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="First" />
      ),
      cell: ({ row }) => {
        return (
          <div className="text-foreground text-md truncate font-semibold flex flex-row items-center min-w-30">
            {parse(row.original.highlightedByField.firstName.highlighted)}
          </div>
        );
      },
      size: 200,
    },
    {
      accessorKey: "lastName",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Last" />
      ),
      cell: ({ row }) => {
        return (
          <div className="text-foreground text-md truncate font-semibold flex flex-row items-center min-w-30">
            {parse(row.original.highlightedByField.lastName.highlighted)}
          </div>
        );
      },
      size: 200,
    },
    {
      accessorKey: "score",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Score" />
      ),
      cell: ({ row }) => {
        return (
          <div
            className="font-bold border rounded-md p-3 w-fit"
            style={{ color: colorScore(row.original.item.score) }}
          >
            {row.original.item.score}
          </div>
        );
      },
      size: 200,
    },
    {
      id: "action_download",
      header: () => (
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="flex flex-1 items-center justify-center min-w-10">
              <GovStarLogo className="size-4 " />
            </div>
          </TooltipTrigger>
          <TooltipContent side="left" className="px-2 py-1 text-xs">
            Download GovStar Resume
          </TooltipContent>
        </Tooltip>
      ),
      size: 20,
      cell: ({ row }) => {
        const downloadPDF = async () => {
          const candidate = position.candidates.value.find(
            (can) => can.id === row.original.item.id
          );
          if (!candidate) return;

          await downloadComponentAsPDF(
            <div className="bg-background p-4 h-[100svh] overflow-visible">
              <ResumePreview candidate={candidate} position={position} />
            </div>,
            {
              filename: `${candidate.firstName.value}-${candidate.lastName.value}-${position.title.value}-Resume.pdf`,
              format: "letter",
              orientation: "portrait",
            }
          );
        };

        return (
          <div
            onClick={downloadPDF}
            className="text-muted-foreground hover:text-foreground text-md truncate font-semibold flex flex-row items-center justify-center opacity-0 shadow-md group-hover:opacity-100 "
          >
            <Download className="size-6" />
          </div>
        );
      },
    },
  ];

  return (
    <div className="flex flex-1 gap-4 flex-col p-1 pl-7 overflow-hidden h-full max-h-full">
      <div className="flex flex-row justify-between items-center">
        <p className="text-muted-foreground text-2xl font-bold">Candidates</p>
      </div>
      <Separator />
      <div className="flex flex-col flex-1 h-full max-h-full gap-4 overflow-hidden p-1">
        <div className="flex flex-row justify-between items-center gap-2">
          <div className="relative">
            <Input
              className="peer max-w-72 pe-9 ps-9"
              placeholder="Search Candidates..."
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

          <Tooltip>
            <TooltipTrigger asChild>
              <Link to={`/new-candidate?positionId=${position.id}`}>
                <Button
                  variant={"outline"}
                  className="bg-accent w-20 ml-auto font-bold cursor-pointer"
                >
                  <UserPlus />
                </Button>
              </Link>
            </TooltipTrigger>
            <TooltipContent side="left" className="px-2 py-1 text-xs">
              Add New Candidate
            </TooltipContent>
          </Tooltip>
        </div>
        <div className="@container h-full w-full flex-grow min-h-120">
          <DataTable
            id={position.id}
            data={filteredCandidates}
            columns={candidatesColumns}
            loading={false}
            defaultComponent={undefined}
            toolbar={<></>}
            initialSort={[
              {
                id: "score",
                desc: true,
              },
            ]}
            selectionAction={handleSelect}
          />
        </div>
      </div>
    </div>
  );
}
