import { FC } from "react";
import { ExternalLink, File as FileIcon, Folder, LockKeyholeOpen } from "lucide-react";
import sizeFormat from "@/utils/sizeFormat";
import { subProps } from "@/components/disk/fileList/FileGeneric";
import SlimButton from "@/components/ui/button/SlimButton";
import { uiStrings } from "@/utils/translate";

const FileListStyled: FC<subProps> = ({ file, clickHandler }) => {
  return (
    <div
      className="
        grid grid-cols-[48px_1fr_auto_auto_auto_48px] sm:grid-cols-[56px_3fr_repeat(3,auto)_56px]
        gap-x-4 items-center px-4 py-3 rounded-xl transition-all duration-200 my-1.5
        cursor-pointer bg-[#282A36] hover:bg-[#44475A]/70 border border-[#44475A]
        hover:border-[#6272A4]/60 hover:shadow-md hover:shadow-[#6272A4]/20 group
      "
      onClick={clickHandler}
    >
      <div className="flex justify-center p-1">
        {file.type === "Folder" ? (
          <Folder
            size={38}
            className="text-[#BD93F9] group-hover:text-[#FF79C6] transition-colors"
          />
        ) : (
          <FileIcon
            size={38}
            className="text-[#BD93F9] group-hover:text-[#FF79C6] transition-colors"
          />
        )}
      </div>

      <span className="font-medium text-[#F8F8F2] truncate pr-3 text-sm leading-5">
        {file.name}
      </span>

      <span className="text-xs text-[#6272A4] hidden sm:block text-center font-mono">
        {file.date.slice(0, 10)}
      </span>

      <span className="text-xs text-[#6272A4] hidden sm:block text-center font-mono">
        {sizeFormat(file.size)}
      </span>

      <div className="hidden sm:flex justify-center">
        <SlimButton
          text={file.type === "Folder" ? uiStrings.open : uiStrings.decrypt}
          onClick={clickHandler}
          className="
            text-[#50FA7B] hover:text-[#50FA7B]/90 hover:bg-[#44475A]/60
            px-3 py-1.5 text-xs font-medium border border-[#44475A]/70
            transition-all duration-150 rounded-lg
          "
        >
          {file.type === "Folder" ? (
            <ExternalLink size={18} />
          ) : (
            <LockKeyholeOpen size={18} />
          )}
        </SlimButton>
      </div>
    </div>
  );
};

export default FileListStyled;