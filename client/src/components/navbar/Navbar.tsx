import { logout } from "@/reducers/userReducer";
import { useAppDispatch, useAppSelector } from "@/hooks/redux-ts";
import { DoorOpen, Search as SearchIcon } from "lucide-react";
import AnimatedLogo from "@/components/navbar/AnimatedLogo";
import Search from "@/components/navbar/Search";
import { uiStrings } from "@/utils/translate";
import { useState } from "react";

const Navbar = () => {
  const isAuth = useAppSelector((state) => state.user.isAuth);
  const dispatch = useAppDispatch();

  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <div className="bg-[#282A36] border-b border-[#44475A] sticky top-0 z-50 backdrop-blur-md w-[80vw] mx-auto">
      <div className="h-14 flex items-center justify-between px-4 sm:px-6 lg:px-8 relative">
        {isAuth && (
          <div
            className={`
              relative transition-all duration-300 ease-out
              ${isSearchOpen ? "w-64 sm:w-80 lg:w-[420px]" : "w-10"}
            `}
          >
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className={`
                absolute inset-y-0 left-0 flex items-center pl-3 z-10
                ${isSearchOpen ? "pointer-events-none" : "pointer-events-auto"}
              `}
            >
              <SearchIcon
                size={22}
                className="text-[#6272A4] transition-colors hover:text-[#BD93F9]"
              />
            </button>

            <Search
              isOpen={isSearchOpen}
              onOpenChange={setIsSearchOpen}
            />
          </div>
        )}

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <AnimatedLogo />
        </div>

        {isAuth && (
          <button
            onClick={() => dispatch(logout())}
            className="
              group p-2 rounded-full
              transition-all duration-200
              hover:bg-[#FF5555]/20 hover:ring-2 hover:ring-[#FF5555]/30
              active:scale-95
            "
            title={uiStrings.logout || "Выйти"}
          >
            <DoorOpen
              size={28}
              color="#F8F8F2"
              className="transition-colors group-hover:text-[#FF5555]"
            />
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;