import { Button } from "@/components/ui/button";
import { Pencil, Plus } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";
import { DropdownMenuItem } from "../ui/dropdown-menu";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { DataFieldInput } from "../ui/DataFieldInput";

interface EditOutputNodeDialogProps {
  outputNode: {
    title: string;
    description: string;
    input: {
      [key: string]: unknown;
    };
    isGolden: boolean;
  };
}

export function EditOutputNodeDialog({
  outputNode,
}: EditOutputNodeDialogProps) {
  const [open, setOpen] = useState(true);
  const [title, setTitle] = useState<string>(outputNode.title);
  const [description, setDescription] = useState<string>(
    outputNode.description,
  );

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  const handleDescriptionChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    setDescription(e.target.value);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <DropdownMenuItem>
          <Pencil />
          Edit
        </DropdownMenuItem>
      </DialogTrigger>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader className="border-b border-input pb-2">
          <DialogTitle className="flex flex-row gap-2 items-center">
            <Pencil />
            Edit Output
          </DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-4">
          <div className="flex flex-1 gap-2 flex-col">
            <Label htmlFor="title">Title</Label>
            <Input
              placeholder="Enter output title"
              id="title"
              value={title}
              onChange={handleTitleChange}
              className="bg-muted"
            />
          </div>
          <div className="flex flex-1 gap-2 flex-col">
            <Label htmlFor="description">Description</Label>
            <Textarea
              placeholder="Enter details on the signal output..."
              id="description"
              value={description}
              onChange={handleDescriptionChange}
              className="flex-1 bg-muted field-sizing-content resize-none"
            />
          </div>
          <div className="flex flex-1 gap-2 flex-col">
            <Label htmlFor="description">Fields</Label>
            {outputNode.input && Object.keys(outputNode.input).length > 0
              ? Object.entries(outputNode.input).map(
                  ([fieldName, fieldType]) => (
                    <DataFieldInput
                      key={fieldName}
                      fieldName={fieldName}
                      fieldType={fieldType as string}
                    />
                  ),
                )
              : null}
            <Button variant="outline" className="w-full">
              <Plus /> Add Field
            </Button>
          </div>
        </div>

        <DialogFooter className="mt-4">
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button type="submit">Save</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
