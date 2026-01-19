import { ChangeEventHandler, useRef, useState, useEffect } from "react";
import { setSearch, showLoader } from "@/reducers/appReducer";
import { getFiles, searchFiles } from "@/actions/file";
import { useAppDispatch, useAppSelector } from "@/hooks/redux-ts";
import Input from "@/components/ui/input/Input";
import { uiStrings } from "@/utils/translate";
import { Search as SearchIcon } from "lucide-react";

interface SearchProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const Search = ({ isOpen, onOpenChange }: SearchProps) => {
  const currentDir = useAppSelector((state) => state.files.currentDir);
  const dispatch = useAppDispatch();
  const [searchName, setSearchName] = useState("");
  const [searchTimeout, setSearchTimeout] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const searchChangeHandler: ChangeEventHandler<HTMLInputElement> = (e) => {
    const value = e.target.value;
    setSearchName(value);

    if (searchTimeout) clearTimeout(searchTimeout);

    dispatch(showLoader());

    if (value.trim() !== "") {
      setSearchTimeout(
        setTimeout(
          (val: string) => {
            dispatch(searchFiles(val));
          },
          500,
          value.trim()
        )
      );
    } else {
      dispatch(setSearch(false));
      dispatch(getFiles(currentDir));
    }
  };

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        inputRef.current &&
        !inputRef.current.contains(e.target as Node) &&
        searchName === ""
      ) {
        onOpenChange(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, searchName, onOpenChange]);

  return (
    <div className="relative group">
      <Input
        ref={inputRef}
        onChange={searchChangeHandler}
        value={searchName}
        type="text"
        autoComplete="off"
        placeholder={uiStrings.search}
        onFocus={() => onOpenChange(true)}
        className={`
          w-full bg-[#282A36] border border-[#44475A]
          pl-10 pr-4 py-2.5 rounded-full text-sm text-[#F8F8F2]
          placeholder:text-[#6272A4]
          focus:outline-none focus:border-[#6272A4]/70 focus:ring-2 focus:ring-[#6272A4]/30
          transition-all duration-300
          ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}
        `}
      />

      <button
        type="button"
        onClick={() => onOpenChange(true)}
        className={`
          absolute inset-y-0 left-0 flex items-center pl-3
          ${isOpen ? "pointer-events-none" : "pointer-events-auto"}
        `}
      >
        <SearchIcon
          size={20}
          className="text-[#6272A4] transition-colors group-hover:text-[#BD93F9]"
        />
      </button>
    </div>
  );
};

export default Search;