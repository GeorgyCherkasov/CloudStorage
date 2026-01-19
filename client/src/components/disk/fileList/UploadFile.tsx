import { Card, CardContent } from "@/components/ui/card";
import { FileUp } from "lucide-react";
import { uiStrings } from "@/utils/translate";
import { ChangeEventHandler, MouseEventHandler } from "react";
import { uploadFile } from "@/actions/file";
import { useAppDispatch, useAppSelector } from "@/hooks/redux-ts";

const UploadFile = () => {
  const dispatch = useAppDispatch();
  const currentDir = useAppSelector((state) => state.files.currentDir);
  const fileView = useAppSelector((state) => state.files.view);

  const clearFileInput: MouseEventHandler<HTMLInputElement> = (e) => {
    (e.target as HTMLInputElement).value = "";
  };

  const fileUploadHandler: ChangeEventHandler<HTMLInputElement> = (e) => {
    if (!e.target.files) return;
    const files = [...e.target.files];
    files.forEach((file) => dispatch(uploadFile(file, currentDir)));
  };

  return fileView === "plate" ? (
    <Card
      className="
        w-[212px] h-[280px] rounded-2xl border-2 border-dashed border-[#44475A]
        bg-[#282A36] backdrop-blur-sm transition-all duration-300 cursor-pointer
        hover:border-[#6272A4]/70 hover:bg-[#44475A]/30 hover:shadow-xl
        hover:shadow-[#6272A4]/20 group hover:scale-[1.02] relative overflow-hidden
      "
    >
      <CardContent className="p-8 flex flex-col items-center justify-center h-full relative z-10">
        <label
          htmlFor="upload-input"
          className="
            flex flex-col items-center text-center cursor-pointer
            text-[#6272A4] group-hover:text-[#50FA7B] transition-all duration-200
            select-none
          "
        >
          <FileUp
            size={80}
            className="
              mb-5 text-[#BD93F9] group-hover:text-[#50FA7B]
              group-hover:scale-110 group-hover:rotate-6 transition-all duration-300
            "
          />
          <span className="font-semibold text-lg leading-tight text-[#F8F8F2]">
            Загрузить файл
          </span>
          <span className="text-xs text-[#6272A4] mt-2">
            Перетащите файлы или кликните
          </span>
        </label>
        <input
          multiple={true}
          onClick={clearFileInput}
          onChange={fileUploadHandler}
          type="file"
          id="upload-input"
          className="hidden"
        />
      </CardContent>
    </Card>
  ) : (
    <div className="flex items-center justify-center my-1.5">
      <div
        className="
          rounded-xl px-5 py-3 transition-all duration-300 cursor-pointer
          bg-[#282A36] hover:bg-[#44475A]/70 border border-[#44475A]
          hover:border-[#6272A4]/60 hover:shadow-md flex items-center gap-4 group
        "
      >
        <label
          htmlFor="upload-input-list"
          className="
            flex items-center gap-4 cursor-pointer text-[#6272A4]
            group-hover:text-[#50FA7B] transition-colors
          "
        >
          <FileUp
            size={38}
            className="
              text-[#BD93F9] group-hover:text-[#50FA7B]
              group-hover:scale-110 transition-transform duration-200 ml-1
            "
          />
          <span className="font-medium text-sm text-[#F8F8F2]">
            Загрузить файл
          </span>
        </label>
        <input
          multiple={true}
          onClick={clearFileInput}
          onChange={fileUploadHandler}
          type="file"
          id="upload-input-list"
          className="hidden"
        />
      </div>
    </div>
  );
};

export default UploadFile;