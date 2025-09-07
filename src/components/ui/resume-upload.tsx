import { AlertCircleIcon, FileUser, XIcon } from "lucide-react";
import { useFileUpload, type FileWithPreview } from "@/hooks/use-file-upload";
import { useEffect } from "react";

interface IResumeUpload {
  setSelectedFile: React.Dispatch<
    React.SetStateAction<FileWithPreview | undefined>
  >;
}

export default function ResumeUpload({ setSelectedFile }: IResumeUpload) {
  const maxSizeMB = 5;
  const maxSize = maxSizeMB * 1024 * 1024; // 5MB default
  const accepts = ".pdf,.docx,.txt,.rtf,.odt,.md,.markdown,.png,.jpg,.jpeg";

  const [
    { files, isDragging, errors },
    {
      handleDragEnter,
      handleDragLeave,
      handleDragOver,
      handleDrop,
      openFileDialog,
      removeFile,
      getInputProps,
    },
  ] = useFileUpload({
    accept: accepts,
    maxSize,
  });

  const selectedFile = files[0];
  const previewUrl = selectedFile?.preview || null;

  useEffect(() => {
    setSelectedFile(selectedFile);
  }, [selectedFile]);

  return (
    <div className="flex flex-col gap-2 flex-1">
      <div className="relative h-full">
        <div
          role="button"
          onClick={openFileDialog}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          data-dragging={isDragging || undefined}
          className="h-full border-input hover:bg-accent/10 data-[dragging=true]:bg-accent/10 has-[input:focus]:border-ring has-[input:focus]:ring-ring/50 relative flex min-h-52 flex-col items-center justify-center overflow-hidden rounded-xl border-3 border-dashed p-4 transition-colors has-disabled:pointer-events-none has-disabled:opacity-50 has-[img]:border-none has-[input:focus]:ring-[3px] cursor-pointer"
        >
          <input
            {...getInputProps()}
            className="sr-only"
            aria-label="Upload file"
          />
          {previewUrl ? (
            <div className="flex absolute inset-0 border-3 border-dashed border-input rounded-xl items-center justify-center flex-col gap-10">
              <img
                src={previewUrl}
                alt={selectedFile.file?.name || "Uploaded Resume"}
                className="mt-20 size-[calc(100%-40px)] object-cover shadow shadow-accent-foreground rounded-md"
              />
              <p className="mt-auto text-accent-foreground text-md">
                {selectedFile.file.name}
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center px-4 py-3 text-center">
              <div
                className="bg-accent-foreground text-background mb-2 flex size-20 shrink-0 items-center justify-center rounded-full border border-input"
                aria-hidden="true"
              >
                <FileUser className="size-full p-4" />
              </div>
              <p className="mb-1.5 text-xl font-medium">
                Drop & Drop resume or click to browse
              </p>
              <p className="text-muted-foreground text-xs">{accepts}</p>
              <p className="text-muted-foreground text-xs">
                (Max Size: {maxSizeMB}MB)
              </p>
            </div>
          )}
        </div>
        {previewUrl && (
          <div className="absolute top-4 right-4">
            <button
              type="button"
              className="focus-visible:border-ring focus-visible:ring-ring/50 z-50 flex size-8 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition-[color,box-shadow] outline-none hover:bg-black/80 focus-visible:ring-[3px]"
              onClick={() => removeFile(selectedFile.id)}
              aria-label="Remove"
            >
              <XIcon className="size-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {errors.length > 0 && (
        <div
          className="text-destructive flex items-center gap-1 text-xs"
          role="alert"
        >
          <AlertCircleIcon className="size-3 shrink-0" />
          <span>{errors[0]}</span>
        </div>
      )}
    </div>
  );
}
