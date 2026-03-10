import { breadcrumbs } from "@/signals/navigation";
import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { Plus } from "lucide-react";
import { DataTable } from "../ui/DataTable/data-table";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTableColumnHeader } from "../ui/DataTable/data-table-column-header";
import { signals, type ISignal } from "@/signals/signals";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { cn } from "@/lib/utils";
import { LIFECYCLES } from "@/lib/data-processing";

export function Signals() {
  const navigate = useNavigate();
  const { signalId } = useParams();

  useEffect(() => {
    breadcrumbs.value = ["Signals"];
  }, [signalId]);

  const skillsColumns: ColumnDef<ISignal>[] = [
    {
      accessorKey: "name",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Signal" />
      ),
      cell: ({ row }) => {
        return (
          <div
            className={cn(
              row.original.isGolden ? "text-yellow-500" : "text-foreground",
              "text-md truncate font-semibold flex flex-row items-center min-w-40",
            )}
          >
            {row.original.name}
          </div>
        );
      },
      size: 200,
    },
    {
      accessorKey: "meanIC",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Mean IC" />
      ),
      cell: ({ row }) => {
        const delta = row.original.metrics.summary.meanIC.delta.numeric;
        const deltaLength = row.original.metrics.summary.meanIC.delta.length;
        return (
          <div className="text-foreground text-xs flex flex-row items-center gap-1">
            <p>{row.original.metrics.summary.meanIC.meanIC.toFixed(3)}</p>
            <p className={delta > 0 ? "text-green-500" : "text-red-500"}>
              {delta > 0 ? "+" : "-"}
              {delta.toFixed(3)} ({deltaLength})
            </p>
          </div>
        );
      },
      size: 200,
    },

    {
      accessorKey: "status",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Status" />
      ),
      cell: ({ row }) => {
        const status = row.original.status;
        const lifecycle = LIFECYCLES.find((l) => l.stage === status);

        return (
          <span
            className={
              "inline-flex items-center rounded-full px-3 py-1 text-xs uppercase w-fit"
            }
            style={{ backgroundColor: lifecycle?.color + "CC" }}
          >
            {status}
          </span>
        );
      },
      size: 200,
    },
    {
      accessorKey: "author",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Author" />
      ),
      cell: ({ row }) => {
        return (
          <div className="text-foreground text-xs flex flex-row items-center">
            <Avatar className="h-8 w-8 rounded-lg flex items-center">
              <AvatarImage
                src={row.original.author.avatar}
                alt={row.original.author.name}
                className="size-6"
              />
              <AvatarFallback className="rounded-lg">CN</AvatarFallback>
            </Avatar>
            {row.original.author.name}
          </div>
        );
      },
      size: 200,
    },
    {
      accessorKey: "createdAt",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Created At" />
      ),
      cell: ({ row }) => {
        return (
          <div className="text-foreground text-xs flex flex-col items-start">
            <p>{row.original.createdAt.toLocaleDateString()}</p>
            <p className="text-muted-foreground">
              {row.original.createdAt.toLocaleTimeString()}
            </p>
          </div>
        );
      },
    },
    {
      accessorKey: "updatedAt",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Updated At" />
      ),
      cell: ({ row }) => {
        return (
          <div className="text-foreground text-xs flex flex-col items-start">
            <p>{row.original.updatedAt.toLocaleDateString()}</p>
            <p className="text-muted-foreground">
              {row.original.updatedAt.toLocaleTimeString()}
            </p>
          </div>
        );
      },
      size: 200,
    },
    {
      accessorKey: "version",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Version" />
      ),
      cell: ({ row }) => {
        return (
          <div className="text-foreground text-xs flex flex-row items-center">
            {row.original.version}
          </div>
        );
      },
      size: 200,
    },
    {
      accessorKey: "description",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Description" />
      ),
      cell: ({ row }) => {
        return (
          <div className="text-foreground text-xs flex flex-row items-center">
            {row.original.description}
          </div>
        );
      },
      size: 200,
    },
  ];

  const handleSelect = (signal: ISignal) => {
    if (signal.id) {
      navigate(`/signals/${signal.id}`);
    }
  };

  return (
    <div className="flex flex-1 flex-col">
      <div className="@container flex flex-1 gap-4 overflow-auto pt-4">
        <DataTable
          id={"Signals"}
          data={signals.value}
          columns={skillsColumns}
          loading={false}
          defaultComponent={undefined}
          initialSort={[
            {
              id: "value",
              desc: true,
            },
          ]}
          selectionAction={handleSelect}
          columnVisibility={{
            createdAt: false,
            description: false,
          }}
          actionButton={
            <Link to={`/new-signal`}>
              <Button
                variant={"outline"}
                className="bg-accent w-fit font-bold cursor-pointer"
              >
                <Plus /> New Signal
              </Button>
            </Link>
          }
        />
      </div>
    </div>
  );
}
