import { GovStar } from "../ui/gov-star";
import type { ICandidate, IPosition } from "@/signals/positions";
import { colorScore, colorValue, splitIntoFive } from "@/lib/utils";
import { Label } from "../ui/label";
import { ReadOnlyDetail } from "../ui/read-only-detail";
import { DataTable } from "../ui/DataTable/data-table";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTableColumnHeader } from "../ui/DataTable/data-table-column-header";
import { Icon } from "../ui/icon-picker";

export interface ISkillSummary {
  skill: string;
  experience: number;
  desired?: number;
  value: number;
}

const mockData: ISkillSummary[] = [
  { skill: "TypeScript", experience: 10, desired: 4, value: 20 },
  { skill: "JS", experience: 10, desired: 4, value: 12 },
  { skill: "React", experience: 1, desired: 4, value: 3 },
  { skill: "Node", experience: 6, desired: 5, value: 2 },
  { skill: "Kubernetes", experience: 5, desired: 5, value: 11 },
  { skill: "Docker", experience: 4, desired: 5, value: 5 },
  { skill: "Python", experience: 0, desired: undefined, value: 0.2 },
  { skill: "Java", experience: 3, desired: 4, value: 1.5 },
  { skill: "UI/UX", experience: 2, desired: 4, value: 9.1 },
  { skill: "Leadership", experience: 1, desired: 4, value: 3.2 },
];

interface ICandidateResumePreview {
  candidate: ICandidate;
  position: IPosition;
}

export function ResumePreview({
  candidate,
  position,
}: ICandidateResumePreview) {
  const generateRatingDisplay = (rating: number) => {
    const starList = splitIntoFive(rating);
    return starList.map((star: number, idx: number) => (
      <div key={idx} className="size-5">
        <GovStar key={idx} percentage={star} />
      </div>
    ));
  };

  const skillsColumns: ColumnDef<ISkillSummary>[] = [
    {
      accessorKey: "skill",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Skill" />
      ),
      cell: ({ row }) => {
        return (
          <div className="text-foreground text-md truncate font-semibold flex flex-row items-center min-w-40">
            {row.original.skill}
          </div>
        );
      },
      size: 200,
    },
    {
      accessorKey: "experience",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Experience (yrs)" />
      ),
      cell: ({ row }) => {
        return (
          <div className="text-foreground text-xs flex flex-row items-center">
            {row.original.experience}
          </div>
        );
      },
      size: 200,
    },
    {
      accessorKey: "desired",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Desired (yrs)" />
      ),
      cell: ({ row }) => {
        return (
          <div className="text-foreground text-xs flex flex-row items-center">
            {row.original.desired}
          </div>
        );
      },
      size: 200,
    },
    {
      accessorKey: "value",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Value" />
      ),
      cell: ({ row }) => {
        return (
          <div
            className="text-foreground text-md  flex flex-row items-center justify-center border rounded-full py-1"
            style={{ color: colorValue(row.original.value) }}
          >
            {row.original.value}
          </div>
        );
      },
    },
    {
      id: "qualification",
      header: () => <></>,
      cell: ({ row }) => {
        const exp = row.original.experience;
        const des = row.original.desired;

        let qualification: any = { icon: "minus", color: "red" };

        if (!des) qualification = { icon: "", color: "grey" };
        else if (des <= exp) qualification = { icon: "check", color: "green" };

        return (
          <div
            className="text-md flex items-center min-w-10 justify-center border-l border-input"
            style={{ color: qualification.color }}
          >
            {qualification.icon && <Icon name={qualification.icon} />}
          </div>
        );
      },
    },
  ];

  return (
    <>
      <div className="bg-muted flex flex-col gap-4 border border-input rounded-md p-3 shadow shadow-accent-foreground">
        <div className="flex flex-row items-center justify-between">
          <div className="flex flex-col gap-1">
            <p className="text-muted-foreground text-2xl font-bold">
              {candidate.firstName.value} {candidate.lastName.value}
            </p>
            <p className="text-muted-foreground text-xs">
              {position.title.value}
            </p>
          </div>

          <p
            className="ml-auto font-bold border rounded-md p-3"
            style={{ color: colorScore(candidate.score.value) }}
          >
            {candidate.score.value.toPrecision(2)}
          </p>
        </div>
        <div className="flex flex-row items-center justify-between">
          <div className="flex flex-col gap-2 items-center">
            <div className="flex flex-row gap-1">
              {generateRatingDisplay(2.5)}
            </div>
            <p className="text-muted-foreground text-xs font-bold">Technical</p>
          </div>
          <div className="flex flex-col gap-2 items-center">
            <div className="flex flex-row gap-1">
              {generateRatingDisplay(3.7)}
            </div>
            <p className="text-muted-foreground text-xs font-bold">
              Non Technical
            </p>
          </div>
          <div className="flex flex-col gap-2 items-center">
            <div className="flex flex-row gap-1">
              {generateRatingDisplay(4.5)}
            </div>
            <p className="text-muted-foreground text-xs font-bold">Domain</p>
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 min-h-0 max-h-fit">
        <Label>Summary</Label>
        <div className="flex w-full">
          <ReadOnlyDetail
            value={"Detailed explaination summary of who the candidate is"}
          />
        </div>
      </div>
      <div className="@container h-[calc(100%-40px)] w-full flex-1">
        <DataTable
          id={`${position.id}-${candidate.id}`}
          data={mockData}
          columns={skillsColumns}
          loading={false}
          defaultComponent={undefined}
          toolbar={<Label>Skills</Label>}
          initialSort={[
            {
              id: "value",
              desc: true,
            },
          ]}
        />
      </div>
    </>
  );
}
