import { breadcrumbs } from "@/signals/navigation";
import { useEffect, useState } from "react";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";
import { Input } from "../ui/input";
import { positions } from "@/signals/positions";
import { signal } from "@preact/signals-react";
import { useNavigate } from "react-router-dom";
import { IconPicker, type IconName } from "../ui/icon-picker";

export function CreatePosition() {
  const navigate = useNavigate();
  const [title, setTitle] = useState<string>("");
  const [icon, setIcon] = useState<IconName>("bot");
  const [about, setAbout] = useState<string>("");
  const [responsibilites, setResponsibilites] = useState<string>("");
  const [requirements, setRequirements] = useState<string>("");
  const [validTitle, setValidTitle] = useState<boolean>(true);
  const [validAbout, setValidAbout] = useState<boolean>(true);
  const [validResponsibilites, setValidResponsibilities] =
    useState<boolean>(true);
  const [validRequirements, setValidRequirements] = useState<boolean>(true);

  useEffect(() => {
    breadcrumbs.value = ["Create Position"];
  }, []);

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

  const handleCreatePosition = () => {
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

    const newPosId = `pos-${positions.value.length + 1}`;
    const newPos = {
      id: newPosId,
      title: signal(title),
      icon: signal(icon),
      about: signal(about),
      responsibilites: signal(responsibilites),
      requirements: signal(requirements),
      isOpen: true,
      candidates: signal([]),
    };
    positions.value = [...positions.value, newPos];
    navigate(`/${newPosId}`);
  };

  return (
    <div className="flex flex-1 gap-4 flex-col">
      <div className="flex flex-row gap-8">
        <div className="flex flex-1 gap-2 flex-col">
          <Label htmlFor="title">Job Title</Label>
          <Input
            placeholder="Enter position title"
            id="title"
            value={title}
            onChange={handleTitleChange}
            aria-invalid={!validTitle}
            className="bg-muted"
          />
        </div>
        <div className="flex flex-1 max-w-20 gap-2 flex-col">
          <Label htmlFor="iconPicker">Icon</Label>
          <IconPicker value={icon} onValueChange={(value) => setIcon(value)} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2">
        <Label htmlFor="about">About</Label>
        <Textarea
          placeholder="Enter why the position exists..."
          id="about"
          value={about}
          onChange={handleAboutChange}
          aria-invalid={!validAbout}
          className="flex-1 bg-muted"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2">
        <Label htmlFor="responsibilities">Responsibilities</Label>
        <Textarea
          placeholder="Enter responsibilities for the position..."
          id="responsibilities"
          value={responsibilites}
          onChange={handleResponsibilitiesChange}
          aria-invalid={!validResponsibilites}
          className="flex-1 bg-muted"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2">
        <Label htmlFor="requirements">Requirements</Label>
        <Textarea
          placeholder="Enter qualification for the position..."
          id="requirements"
          value={requirements}
          onChange={handleRequirementsChange}
          aria-invalid={!validRequirements}
          className="flex-1 bg-muted"
        />
      </div>
      <Button
        onClick={handleCreatePosition}
        disabled={
          !validTitle ||
          !validAbout ||
          !validResponsibilites ||
          !validResponsibilites
        }
        variant={"outline"}
        className="bg-accent w-40 ml-auto font-bold cursor-pointer md:w-60"
      >
        Create Position <Plus />
      </Button>
    </div>
  );
}
