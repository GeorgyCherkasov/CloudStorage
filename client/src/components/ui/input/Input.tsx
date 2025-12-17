import React, { ChangeEventHandler, MouseEventHandler, useRef } from "react";
import styles from "./input.module.css";
import { classTools } from "@/utils/classTools";

type propsType = {
  value?: string;
  type: string;
  placeholder: string;
  classnameBox?: string;
  classnameInput?: string;
  className?: never;
  onClick?: MouseEventHandler<HTMLInputElement>;
  [_: string]: any;
};

type changeType =
  | {
      onChange: ChangeEventHandler<HTMLInputElement>;
      setValue?: never;
    }
  | {
      setValue: (value: string) => void;
      onChange?: never;
    };

const Input = ({
  classnameBox,
  classnameInput,
  setValue,
  value,
  type,
  placeholder,
  onChange,
  onClick,
  ...props
}: propsType & changeType) => {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div
      className={classTools(styles.box, classnameBox)}
      onClick={() => ref.current?.focus()}>
      <input
        onChange={onChange ? onChange : e => setValue(e.target.value)}
        onClick={onClick ? onClick : e => e.stopPropagation()}
        value={value}
        type={type}
        ref={ref}
        placeholder={placeholder}
        className={`
        w-full h-full p-3 rounded-lg
        bg-[#111111]
        text-white
        outline-none
        border-b-2
        border-b-[#A5D9E3]
        focus:shadow-[0_0_12px_#A5D9E366]
        transition-shadow
        duration-300
        placeholder-[#888888]
        ${classnameBox}
      `}
        {...props}
      />
    </div>
  );
};

export default Input;
