import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger, } from "@radix-ui/react-dropdown-menu";
import DropdownTriggerPseudoButton from "@/components/disk/fileList/actions/DropdownTriggerPseudoButton";
import DefaultButton from "@/components/ui/button/DefaultButton";
import { Trash2 } from "lucide-react";
import { FC, MouseEventHandler, RefObject } from "react";
import { deleteFile } from "@/actions/file";
import { useAppDispatch } from "@/hooks/redux-ts";
import { IFile } from "@/types/file";
import { classTools } from "@/utils/classTools";
import { uiStrings } from "@/utils/translate";

type subProps = {
    file: IFile;
    refProp?: RefObject<HTMLDivElement | null>;
    className?: string;
};

const ActionsDropdown: FC<subProps> = ({ refProp, file, className }) => {
    const dispatch = useAppDispatch();

    const deleteClickHandler: MouseEventHandler = e => {
        e.stopPropagation();
        dispatch(deleteFile(file));
    };

    return (
        <DropdownMenu
            onOpenChange={open => {
                if (open) {
                    refProp?.current?.classList.remove("hidden");
                } else {
                    refProp?.current?.classList.add("hidden");
                }
            }}
        >
            <DropdownMenuTrigger className={classTools("outline-none", className)}>
                <DropdownTriggerPseudoButton />
            </DropdownMenuTrigger>
            <DropdownMenuContent
                sideOffset={6}
                className="
          min-w-[160px]
          bg-[#171717] border border-white/8 rounded-xl shadow-xl shadow-black/35
          py-1.5 px-1 text-sm backdrop-blur-sm
          data-[side=top]:animate-slide-down
          data-[side=bottom]:animate-slide-up
          data-[side=left]:animate-slide-right
          data-[side=right]:animate-slide-left
        "
            >
                <DropdownMenuLabel className="px-3 py-1.5 text-xs font-normal text-gray-400 uppercase tracking-wider">
                    {uiStrings.actions}
                </DropdownMenuLabel>
                <DropdownMenuItem className="outline-none cursor-pointer p-0">
                    <DefaultButton
                        text={uiStrings.delete}
                        onClick={deleteClickHandler}
                        className="
              w-full justify-start gap-2.5 text-red-400/90
              hover:text-red-300 hover:bg-white/5 px-3 py-2
              transition-all duration-150 rounded-lg
            "
                    >
                        <Trash2 size={16} />
                    </DefaultButton>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default ActionsDropdown;