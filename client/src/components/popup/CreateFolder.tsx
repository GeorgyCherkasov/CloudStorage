import { useState } from "react";
import Input from "@/components/ui/input/Input";
import { setPopupDisplay } from "@/reducers/fileReducer";
import { createDir } from "@/actions/file";
import { useAppDispatch, useAppSelector } from "@/hooks/redux-ts";
import { ArrowRight, X } from "lucide-react";
import DefaultButton from "@/components/ui/button/DefaultButton";
import { uiStrings } from "@/utils/translate";

const CreateFolder = () => {
  const [dirName, setDirName] = useState("");
  const popupDisplay = useAppSelector((state) => state.files.popupDisplay);
  const currentDir = useAppSelector((state) => state.files.currentDir);
  const dispatch = useAppDispatch();

  const isOpen = popupDisplay === "flex";

  return (
    <div
      className={`fixed inset-0 bg-black/65 backdrop-blur-sm z-50 flex items-center justify-center transition-opacity duration-200 ${
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      onClick={() => dispatch(setPopupDisplay("none"))}
    >
      <div
        className={`w-full max-w-lg mx-4 sm:mx-6 bg-[#282A36] border border-[#44475A] rounded-2xl shadow-2xl shadow-black/60 p-8 flex flex-col gap-6 transform transition-all duration-300 ${
          isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold text-[#F8F8F2] truncate flex-1">
            Введите имя новой папки
          </h2>
          <button
            onClick={() => dispatch(setPopupDisplay("none"))}
            className="p-2 rounded-lg text-[#6272A4] hover:text-[#F8F8F2] hover:bg-[#44475A]/50 transition-colors flex-shrink-0"
          >
            <X size={24} />
          </button>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <Input
              type="text"
              placeholder={uiStrings.enterFolderName}
              value={dirName}
              setValue={setDirName}
              className="
                flex-1 w-full h-14 px-5 bg-[#44475A]/30 border border-[#44475A]
                text-[#F8F8F2] placeholder:text-[#6272A4]
                rounded-xl focus:outline-none focus:border-[#6272A4]/70
                focus:ring-2 focus:ring-[#6272A4]/30 transition-all duration-200
              "
            />

            <DefaultButton
              text=""
              variant="primary"
              size="lg"
              className="
                h-14 w-14 min-w-0 p-0 bg-[#50FA7B]/20 hover:bg-[#50FA7B]/40
                text-[#50FA7B] hover:text-white rounded-xl transition-all duration-200
                flex items-center justify-center shadow-sm hover:shadow-md
                hover:shadow-[#50FA7B]/30
              "
              onClick={() => {
                if (dirName.trim()) {
                  dispatch(createDir(dirName.trim(), currentDir));
                  setDirName("");
                }
              }}
              disabled={!dirName.trim()}
            >
              <ArrowRight size={24} />
            </DefaultButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateFolder;