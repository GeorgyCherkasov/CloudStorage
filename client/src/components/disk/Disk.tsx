import { useEffect } from "react";
import { getFiles, uploadFile } from "@/actions/file";
import FilesContainer from "./fileList/FilesContainer";
import CreateFolder from "../popup/CreateFolder";
import { AskPass } from "../popup/AskPass";
import { useAppDispatch, useAppSelector } from "@/hooks/redux-ts";
import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { uiStrings } from "@/utils/translate";
import { ArrowLeftCircle, FolderPlus, LayoutGrid, List } from "lucide-react";
import { setFileView, setPopupDisplay } from "@/reducers/fileReducer";
import DefaultButton from "@/components/ui/button/DefaultButton";
import { popStack, setCurrentDir } from "@/reducers/fileReducer";

const Disk = () => {
  const dispatch = useAppDispatch();
  const currentDir = useAppSelector((state) => state.files.currentDir);
  const fileView = useAppSelector((state) => state.files.view);
  const dirStack = useAppSelector((state) => state.files.dirStack);
  const loader = useAppSelector((state) => state.app.loader);

  useEffect(() => {
    dispatch(getFiles(currentDir));
  }, [currentDir, dispatch]);

  const backClickHandler = () => {
    if (dirStack.length > 0) {
      const backDirId = dirStack[dirStack.length - 1]!;
      dispatch(popStack());
      dispatch(setCurrentDir(backDirId));
    } else {
      dispatch(setCurrentDir(null));
    }
  };

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      acceptedFiles.forEach((file) => dispatch(uploadFile(file, currentDir)));
    },
    [currentDir, dispatch]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    noClick: true,
    noKeyboard: true,
    preventDropOnDocument: true,
  });

  if (loader) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-64px)]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#6272A4]" />
      </div>
    );
  }

  return (
    <div className="relative flex flex-col h-[calc(100vh-64px)] outline-0 bg-[#282A36]">
      <div className="flex flex-1 overflow-hidden" {...getRootProps()}>
        <aside
          className="
            hidden lg:flex flex-col w-16 xl:w-20 2xl:w-24
            bg-[#282A36] border-r border-[#44475A]
            py-6 px-1 gap-3 shrink-0 overflow-y-auto overflow-x-hidden
            hover:w-20 xl:hover:w-24 transition-all duration-300
          "
        >
          {/* Назад */}
          <div className="flex justify-start pl-1">
            <DefaultButton
              text=""
              onClick={backClickHandler}
              className="
                p-2.5 rounded-xl group
                bg-[#44475A]/60 hover:bg-[#6272A4]/70 active:bg-[#6272A4]/90
                text-[#F8F8F2] hover:text-[#F8F8F2]
                transition-all duration-200 shadow-sm hover:shadow-lg
                w-[68px] h-11 flex items-center justify-center
              "
              title="Назад"
            >
              <ArrowLeftCircle size={24} className="group-hover:scale-110 transition-transform" />
            </DefaultButton>
          </div>

          {/* Новая папка */}
          <div className="flex justify-start pl-1">
            <DefaultButton
              text=""
              onClick={() => dispatch(setPopupDisplay("flex"))}
              className="
                p-2.5 rounded-xl group
                bg-[#44475A]/60 hover:bg-[#6272A4]/70 active:bg-[#6272A4]/90
                text-[#F8F8F2] hover:text-[#F8F8F2]
                transition-all duration-200 shadow-sm hover:shadow-lg
                w-[68px] h-11 flex items-center justify-center
              "
              title="Новая папка"
            >
              <FolderPlus size={24} className="group-hover:scale-110 transition-transform" />
            </DefaultButton>
          </div>

          <div className="w-10/12 h-px bg-[#44475A] mx-auto my-5" />

          <div className="flex flex-col gap-2.5 mt-2">
            <div className="flex justify-start pl-1">
              <DefaultButton
                text=""
                onClick={() => dispatch(setFileView("plate"))}
                className={`
                  p-2.5 rounded-xl group
                  bg-[#44475A]/60 hover:bg-[#6272A4]/70
                  ${fileView === "plate"
                  ? "bg-[#6272A4] text-[#F8F8F2] shadow-lg shadow-[#6272A4]/40 ring-1 ring-[#6272A4]/60"
                  : "text-[#F8F8F2] hover:text-[#F8F8F2]"
                }
                  transition-all duration-200 shadow-sm hover:shadow-lg
                  w-[68px] h-11 flex items-center justify-center
                `}
                title="Плитка"
              >
                <LayoutGrid size={24} className="group-hover:scale-110 transition-transform" />
              </DefaultButton>
            </div>

            <div className="flex justify-start pl-1">
              <DefaultButton
                text=""
                onClick={() => dispatch(setFileView("list"))}
                className={`
                  p-2.5 rounded-xl group
                  bg-[#44475A]/60 hover:bg-[#6272A4]/70
                  ${fileView === "list"
                  ? "bg-[#6272A4] text-[#F8F8F2] shadow-lg shadow-[#6272A4]/40 ring-1 ring-[#6272A4]/60"
                  : "text-[#F8F8F2] hover:text-[#F8F8F2]"
                }
                  transition-all duration-200 shadow-sm hover:shadow-lg
                  w-[68px] h-11 flex items-center justify-center
                `}
                title="Список"
              >
                <List size={24} className="group-hover:scale-110 transition-transform" />
              </DefaultButton>
            </div>
          </div>
        </aside>

        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <main className="flex-1 overflow-hidden">
            <div className="h-full overflow-y-auto p-4 lg:p-6 xl:p-8">
              <FilesContainer />
            </div>
          </main>
        </div>
      </div>

      {isDragActive && (
        <div className="absolute inset-0 z-40 flex items-center justify-center pointer-events-none">
          <div
            className="
              w-[95%] h-[95%] max-w-7xl mx-auto
              border-3 border-dashed border-[#6272A4]/70 rounded-2xl
              bg-[#282A36]/80 backdrop-blur-md
              flex items-center justify-center text-[#F8F8F2] text-3xl font-medium
              shadow-2xl shadow-[#44475A]/50
              animate-pulse-slow
            "
          >
            Перетащите файлы сюда или кликните
          </div>
        </div>
      )}

      <input {...getInputProps()} className="hidden" />

      <CreateFolder />
      <AskPass />
    </div>
  );
};

export default Disk;