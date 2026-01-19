import { Link } from "react-router";

const AnimatedLogo = () => {
    return (
        <Link
            to="/"
            className="group py-1.5 px-3 rounded-lg transition-all duration-300 ease-out hover:bg-white/[0.07] hover:shadow-sm active:scale-[0.98] select-none flex items-center gap-2.5"
        >
            <span className="text-xl font-semibold tracking-tight text-gray-100 group-hover:text-white transition-colors">
        CLOUD STORAGE
      </span>
        </Link>
    );
};

export default AnimatedLogo;