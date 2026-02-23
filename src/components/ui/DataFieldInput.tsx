import { useState } from "react";
import { Input } from "../ui/input";
import { SearchSelect } from "./SearchSelect/SearchSelect";

interface IDataType {
  id: string;
  title: string;
}

const dataTypeList = [
  { id: "number", title: "Number" },
  { id: "string", title: "String" },
  { id: "date", title: "Date" },
];

interface DataFieldInputProps {
  fieldName: string;
  fieldType: string;
}

export function DataFieldInput({ fieldName, fieldType }: DataFieldInputProps) {
  const [title, setTitle] = useState<string>(fieldName);
  const [dataType, setDataType] = useState<IDataType>(
    dataTypeList.find((dt) => dt.id === fieldType) || dataTypeList[0],
  );

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  return (
    <div className="flex flex-row flex-1 gap-4">
      <div className="flex-1">
        <Input
          placeholder="Enter output title"
          id="title"
          value={title}
          onChange={handleTitleChange}
          className="bg-muted h-12 w-full"
        />
      </div>

      <SearchSelect
        label="Data Type"
        options={dataTypeList}
        value={dataType}
        setValue={setDataType}
        setAction={() => {}}
        valueKey="id"
        labelKey="title"
        showLabel={false}
        className="max-h-fit flex-1"
      />
    </div>
  );
}
