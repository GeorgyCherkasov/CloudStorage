import React, { ReactElement } from "react";
import { classTools } from "@/utils/classTools";
import { StyledButton } from "@/components/ui/button/DefaultButton";

const SlimButton = ({
  children,
  text,
  className,
  ...props
}: React.PropsWithChildren<{
  text: string;
  className?: string;
  [_: string]: any;
}>) => {
  return (
    <StyledButton
      {...props}
      className={`
        flex
        items-center
        gap-2
        px-3
        py-2
        rounded-lg
        font-bold
        text-base
        tracking-wider
        transition-all
        duration-300
        hover:bg-gradient-to-b
        hover:from-[#414141d1] hover:via-[#61616150] hover:to-[#4f4f4f99]
        hover:shadow-[0_0_15px_#A5D9E366]
        active:scale-95
        ${className}
      `}>
      <div className="md:mr-1 group-hover/btn:scale-125 transition-all duration-75">
        {children}
      </div>
      <span className="hidden text-nowrap md:block">{text}</span>
    </StyledButton>
  );
};

export default SlimButton;
