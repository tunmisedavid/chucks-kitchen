"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";
import { MdLocalPhone, MdMail } from "react-icons/md";
import { IoMdLock } from "react-icons/io";
import { IoEyeOff } from "react-icons/io5";

export const InputMail = ({ name }: { name?: string; }) => {
  const [value, setValue] = useState("");

  return (
    <>
      <label
        className="text-sm font-inter font-medium text-[#3B4758]"
        htmlFor="email"
      >
        {name || "Email or phone number"}
      </label>
      <InputContainer className="mt-1 mb-3">
        <MdMail className="text-[#616161] text-xl absolute left-4 top-1/2 -translate-y-1/2 " />
        <Input
          value={value}
          onchange={setValue}
          placeholder="name@gmail.com"
          type="email"
          name="email"
          id="email"
        />
      </InputContainer>
    </>
  );
};

export const InputNumber = () => {
  const [value, setValue] = useState("");

  return (
    <>
      <label
        className="text-sm font-inter font-medium text-[#3B4758]"
        htmlFor="phone"
      >
        Phone number
      </label>
      <InputContainer className="mt-1 mb-3">
        <MdLocalPhone className="text-[#616161] text-xl absolute left-4 top-1/2 -translate-y-1/2 " />
        <input
          className="text-base w-full h-full pl-11 placeholder:text-base  placeholder:text-[#292535] text-black border border-[#BDBDBD] focus:border-2 focus:border-primary-blue rounded-lg font-inter font-normal outline-none "
          placeholder="8123340690"
          value={value}
          onChange={(e) => {
            const input = e.target.value;
            if ( /^\+?[0-9]*$/.test(input) && input.length <= 15)
              setValue(input);
          }}
          maxLength={15}
          type="number"
          name="phone"
          id="phone"
        />
      </InputContainer>
    </>
  );
};

export const InputPassword = ({
  name,
  placeholder,
}: {
  name?: string;
  placeholder?: string;
}) => {
  const [value, setValue] = useState("");
  const [type, setType] = useState("password");

  return (
    <>
      <label
        className="text-sm font-inter font-medium text-[#3B4758]"
        htmlFor="password"
      >
        {name || "Password"}
      </label>
      <InputContainer className="mt-1 mb-3">
        <IoMdLock className="text-[#616161] text-xl absolute left-4 top-1/2 -translate-y-1/2 " />
        <Input
          value={value}
          onchange={setValue}
          placeholder={placeholder || "******"}
          type={type}
          name="password"
          id="password"
        />
        <IoEyeOff
          onClick={() => setType(type === "password" ? "text" : "password")}
          className="text-[#616161] text-xl absolute right-4 top-1/2 -translate-y-1/2  "
        />
      </InputContainer>
    </>
  );
};

const InputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("w-full h-12 relative flex items-center ", className)}>
      {children}
    </div>
  );
};

export const Input = ({
  placeholder,
  className,
  type,
  name,
  id,
  onchange,
  value,
}: {
  className?: string;
  placeholder: string;
  type?: string;
  name?: string;
  id?: string;
  onchange: (value: string) => void;
  value: string;
}) => {
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const input = e.target.value;

    // Allow printable ASCII characters only (no emojis)
    if (/^[\x20-\x7E]*$/.test(input)) {
      onchange(input);
    }
  }
  return (
    <input
      className={cn(
        "text-base w-full h-full pl-11 placeholder:text-base placeholder:text-[#292535] text-black border-[1.5px] border-[#BDBDBD] focus:border-2 focus:border-primary-blue rounded-lg font-inter font-normal outline-none ",
        className,
      )}
      type={type || "text"}
      placeholder={placeholder}
      name={name}
      id={id}
      value={value}
      onChange={handleChange}
    />
  );
};
