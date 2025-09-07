import parse from "html-react-parser";
export const ReadOnlyDetail = ({ value }: { value: string }) => {
  return (
    <div className="bg-muted overflow-auto w-full h-full text-sm border border-input py-2 px-3 whitespace-pre-line rounded-md overflow-[initial] [&>ul]:list-disc [&>ul]:list-inside [&>ul]:flex [&>ul]:flex-col [&>ul>li]:pb-2 [&>h1]:text-muted-foreground [&>h1]:text-bold">
      {parse(value)}
    </div>
  );
};
