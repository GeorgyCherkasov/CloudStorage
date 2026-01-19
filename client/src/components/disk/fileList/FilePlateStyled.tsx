import { FC } from "react";
import { subProps } from "@/components/disk/fileList/FileGeneric";
import { File as FileIcon, Folder, LockKeyholeOpen, Trash2 } from "lucide-react";
import DefaultButton from "@/components/ui/button/DefaultButton";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { useAppDispatch } from "@/hooks/redux-ts";
import { deleteFile } from "@/actions/file";

const FilePlateStyled: FC<subProps> = ({ file, clickHandler }) => {
  const dispatch = useAppDispatch();

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm(`Удалить "${file.name}"?`)) {
      dispatch(deleteFile(file));
    }
  };

  return (
    <Card
      className="
        w-[212px] h-[280px] overflow-hidden rounded-2xl
        bg-[#282A36] border border-[#44475A]
        transition-all duration-300 cursor-pointer
        hover:border-[#6272A4] hover:shadow-xl hover:shadow-[#6272A4]/20
        hover:-translate-y-1
      "
    >
      <CardContent
        className="p-6 flex flex-col items-center text-center h-[210px] pt-8"
        onClick={clickHandler}
      >
        {file.type === "Folder" ? (
          <Folder
            size={76}
            className="mb-4 text-[#BD93F9] transition-colors group-hover:text-[#FF79C6]"
          />
        ) : (
          <FileIcon
            size={76}
            className="mb-4 text-[#BD93F9] transition-colors group-hover:text-[#FF79C6]"
          />
        )}
        <span className="font-semibold text-[#F8F8F2] text-sm leading-snug line-clamp-2 px-2 min-h-[3rem]">
          {file.name}
        </span>
      </CardContent>

      <CardFooter className="px-4 py-2 border-t border-[#44475A] flex justify-center">
        <div className="flex items-center gap-6 -mt-1">
          <DefaultButton
            text=""
            onClick={handleDelete}
            className="
              p-3 rounded-xl bg-[#FF5555]/20 hover:bg-[#FF5555]/40
              text-[#FF5555] hover:text-white
              transition-all duration-200 shadow-sm hover:shadow-md hover:shadow-[#FF5555]/30
            "
            title="Удалить"
          >
            <Trash2 size={20} />
          </DefaultButton>

          {file.type !== "Folder" ? (
            <DefaultButton
              text=""
              onClick={clickHandler}
              className="
                p-3 rounded-xl bg-[#50FA7B]/20 hover:bg-[#50FA7B]/40
                text-[#50FA7B] hover:text-white
                transition-all duration-200 shadow-sm hover:shadow-md hover:shadow-[#50FA7B]/30
              "
              title="Расшифровать"
            >
              <LockKeyholeOpen size={20} />
            </DefaultButton>
          ) : (
            <DefaultButton
              text=""
              onClick={clickHandler}
              className="
                p-3 rounded-xl bg-[#50FA7B]/20 hover:bg-[#50FA7B]/40
                text-[#50FA7B] hover:text-white
                transition-all duration-200 shadow-sm hover:shadow-md hover:shadow-[#50FA7B]/30
              "
              title="Открыть"
            >
              <LockKeyholeOpen size={20} />
            </DefaultButton>
          )}
        </div>
      </CardFooter>
    </Card>
  );
};

export default FilePlateStyled;