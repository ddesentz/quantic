import { ArrowUp, Sparkles } from "lucide-react";
import { Separator } from "../ui/separator";
import { useEffect, useState } from "react";
import { AutosizeTextarea } from "../ui/AutosizeTextarea";
import { cn } from "@/lib/utils";
// @ts-ignore
import GovStarLogoAlt from "@/assets/GovStarLogoAlt.svg?react";
// @ts-ignore
import GovStarLogo from "@/assets/GovStarLogo.svg?react";
import type { ICandidate, IPosition } from "@/signals/positions";

export interface IMessage {
  isUser: boolean;
  message: string;
}

interface ICandidateResumePreview {
  candidate: ICandidate;
  position: IPosition;
}

export function AdditionalContextPanel({
  candidate,
  position,
}: ICandidateResumePreview) {
  const [searchValue, setSearchValue] = useState<string>("");
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [waiting, setWaiting] = useState<boolean>(false);
  const [version, setVersion] = useState<number>(2);

  const handleKeyDown = (event: any) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSendChat();
    }
  };

  // Mock chat bot waiting
  useEffect(() => {
    let aiTimeout: NodeJS.Timeout;
    if (waiting) {
      aiTimeout = setTimeout(() => {
        setWaiting(false);
        const aiMessage = `${candidate.firstName.value}-${candidate.lastName.value}-${position.title.value}-Resume_v${version}.pdf`;
        setVersion((prev) => prev + 1);
        setMessages((prev) => {
          return [...prev, { isUser: false, message: aiMessage }];
        });
      }, 3000);
    }

    return () => {
      clearTimeout(aiTimeout);
    };
  }, [waiting]);

  const handleSendChat = () => {
    if (waiting || searchValue === "") {
      return;
    }
    setWaiting(true);
    setMessages((prev) => {
      return [...prev, { isUser: true, message: searchValue }];
    });
    setSearchValue("");
  };

  return (
    <div className="flex gap-4 flex-col p-1 pl-7 overflow-hidden h-full max-h-full">
      <div className="flex border border-input rounded-md flex-col h-full max-h-full gap-3 bg-background">
        <div className="flex flex-col gap-4 overflow-auto overflow-x-hidden p-3 h-full">
          {messages.map((message, idx) => (
            <div
              key={idx}
              className={cn(
                "block border border-input bg-muted p-3 rounded-xl max-w-3/5 text-sm shrink-0 whitespace-pre-line",
                message.isUser ? "ml-auto bg-accent/30" : "mr-auto bg-muted"
              )}
            >
              {message.message}
            </div>
          ))}
          {messages.length === 0 && (
            <div className="flex flex-col h-full w-full items-center justify-center">
              <Sparkles className="text-accent size-1/2 opacity-30" />
              <p>Use AI to provide more context for the candidate</p>
            </div>
          )}
        </div>
        <div className="relative mt-auto mb-3 px-3">
          <Separator className="my-2" />

          <AutosizeTextarea
            className="mutli-line-input bg-background peer pe-9 ps-6 flex rounded-4xl shadow-md shadow-black [resize:none] z-0 max-h-40!"
            placeholder="Provide more detail"
            value={searchValue}
            onChange={(e) => {
              e.preventDefault();
              setSearchValue(e.target.value);
            }}
            onKeyDown={handleKeyDown}
            aria-multiline
          />
          <div
            onClick={handleSendChat}
            className={cn(
              "cursor-pointer z-10 pointer-events-auto bg-white text-black absolute p-2 inset-y-0 end-0 flex items-center justify-center me-6 peer-disabled:opacity-50 h-fit mt-auto mb-1.5 rounded-full",
              searchValue === "" && "bg-transparent text-muted-foreground"
            )}
          >
            {searchValue === "" ? (
              <>
                {waiting ? (
                  <GovStarLogo className="size-4 animate-[spin_3s_linear_infinite]" />
                ) : (
                  <GovStarLogo className="size-4 " />
                )}
              </>
            ) : (
              <ArrowUp className="size-4" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
