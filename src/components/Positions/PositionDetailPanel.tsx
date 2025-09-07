import { useState } from "react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Icon, IconPicker, type IconName } from "../ui/icon-picker";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import { positions, type IPosition } from "@/signals/positions";
import { Edit, Save } from "lucide-react";
import { signal } from "@preact/signals-react";
import { ReadOnlyDetail } from "../ui/read-only-detail";

export function PositionDetailPanel({ position }: { position: IPosition }) {
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [title, setTitle] = useState<string>(position.title.value);
  const [icon, setIcon] = useState<IconName>(position.icon.value);
  const [about, setAbout] = useState<string>(position.about.value);
  const [responsibilites, setResponsibilites] = useState<string>(
    position.responsibilites.value
  );
  const [requirements, setRequirements] = useState<string>(
    position.requirements.value
  );
  const [validTitle, setValidTitle] = useState<boolean>(true);
  const [validAbout, setValidAbout] = useState<boolean>(true);
  const [validResponsibilites, setValidResponsibilities] =
    useState<boolean>(true);
  const [validRequirements, setValidRequirements] = useState<boolean>(true);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValidTitle(true);
    setTitle(e.target.value);
  };

  const handleAboutChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValidAbout(true);
    setAbout(e.target.value);
  };

  const handleResponsibilitiesChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setValidResponsibilities(true);
    setResponsibilites(e.target.value);
  };

  const handleRequirementsChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setValidRequirements(true);
    setRequirements(e.target.value);
  };

  const handleActionButton = () => {
    if (!isEdit) {
      setIsEdit(true);
    } else {
      // Validate
      let valid = true;
      if (title === "") {
        setValidTitle(false);
        valid = false;
      }
      if (about === "") {
        setValidAbout(false);
        valid = false;
      }
      if (responsibilites === "") {
        setValidResponsibilities(false);
        valid = false;
      }
      if (requirements === "") {
        setValidRequirements(false);
        valid = false;
      }

      if (!valid) return;
      const updatePos = {
        id: position.id,
        title: signal(title),
        icon: signal(icon),
        about: signal(about),
        responsibilites: signal(responsibilites),
        requirements: signal(requirements),
        isOpen: position.isOpen,
        candidates: signal([...position.candidates.value]),
      };
      const newPositions = positions.value.map((pos) => {
        if (pos.id === position.id) {
          return updatePos;
        }
        return pos;
      });
      positions.value = [...newPositions];
      setIsEdit(false);
    }
  };

  return (
    <div className="flex flex-1 gap-4 flex-col p-1 pr-7 overflow-hidden h-full max-h-full">
      <div className="flex flex-row justify-between items-center">
        <p className="text-muted-foreground text-2xl font-bold">Position</p>
        <Button
          onClick={handleActionButton}
          variant={isEdit ? "default" : "outline"}
          className="w-20 ml-auto font-bold cursor-pointer"
        >
          {isEdit ? (
            <>
              Save <Save />
            </>
          ) : (
            <>
              Edit <Edit />
            </>
          )}
        </Button>
      </div>
      <Separator />
      <div className="flex flex-col flex-1 h-full max-h-full gap-4 overflow-hidden p-1">
        <div className="flex flex-row gap-8">
          <div className="flex flex-1 gap-2 flex-col">
            <Label htmlFor="title">Job Title</Label>
            {isEdit ? (
              <Input
                placeholder="Enter position title"
                id="title"
                value={title}
                onChange={handleTitleChange}
                aria-invalid={!validTitle}
                className="bg-muted"
              />
            ) : (
              <div className="h-9 [&>div]:leading-5 [&>div]:pb-0">
                <ReadOnlyDetail value={position.title.value} />
              </div>
            )}
          </div>
          <div className="flex flex-1 max-w-20 gap-2 flex-col">
            <Label htmlFor="iconPicker">Icon</Label>
            {isEdit ? (
              <IconPicker
                value={icon}
                onValueChange={(value) => setIcon(value)}
              />
            ) : (
              <div className="h-9 border border-input rounded-md items-center justify-center flex py-2 px-3">
                <Icon name={icon} className="size-4" />
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-2 min-h-0">
          <Label htmlFor="about">About</Label>
          {isEdit ? (
            <Textarea
              placeholder="Enter why the position exists..."
              id="about"
              value={about}
              onChange={handleAboutChange}
              aria-invalid={!validAbout}
              className="flex-1 bg-muted field-sizing-content resize-none"
            />
          ) : (
            <div className="flex flex-1 w-full min-h-0">
              <ReadOnlyDetail value={position.about.value} />
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-2 min-h-0">
          <Label htmlFor="responsibilities">Responsibilities</Label>
          {isEdit ? (
            <Textarea
              placeholder="Enter responsibilities for the position..."
              id="responsibilities"
              value={responsibilites}
              onChange={handleResponsibilitiesChange}
              aria-invalid={!validResponsibilites}
              className="flex-1 bg-muted field-sizing-content resize-none"
            />
          ) : (
            <div className="flex flex-1 w-full min-h-0">
              <ReadOnlyDetail value={position.responsibilites.value} />
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-2 min-h-0">
          <Label htmlFor="requirements">Requirements</Label>
          {isEdit ? (
            <Textarea
              placeholder="Enter qualification for the position..."
              id="requirements"
              value={requirements}
              onChange={handleRequirementsChange}
              aria-invalid={!validRequirements}
              className="flex-1 bg-muted field-sizing-content resize-none"
            />
          ) : (
            <div className="flex flex-1 w-full min-h-0">
              <ReadOnlyDetail value={position.requirements.value} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
