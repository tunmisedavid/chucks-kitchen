"use client";

import { IoMenu } from "react-icons/io5";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "../ui/sheet";
import Link from "next/link";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { useState } from "react";
import { Button } from "../ui/button";

const SideMenu = ({
  navLinks,
  pathname,
}: {
  navLinks: { tab: string; href: string }[];
  pathname: string;
}) => {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className="absolute right-4 top-1/2 -translate-y-1/2"
        asChild
      >
        <Button variant={"ghost"} size={"icon"}>
          <IoMenu className=" text-black w-6 h-6 cursor-pointer" />
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <VisuallyHidden>
            <SheetTitle>menu</SheetTitle>
          </VisuallyHidden>
        </SheetHeader>
        <div className="flex flex-col mt-5">
          {navLinks.map((link) => (
            <Link
              href={link.href}
              key={link.tab}
              onClick={() => setOpen(false)}
              className={`hover:bg-primary-orange pl-2 h-10 flex items-center ${pathname === link.href ? "text-primary-orange hover:text-white" : ""} `}
            >
              {link.tab}
            </Link>
          ))}
          <Link
            href="/signin"
            className={`hover:bg-primary-orange pl-2 h-10 flex items-center ${pathname === "/signin" ? "text-primary-orange hover:text-white" : ""} `}
            onClick={() => setOpen(false)}
          >
            Sign In
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default SideMenu;
