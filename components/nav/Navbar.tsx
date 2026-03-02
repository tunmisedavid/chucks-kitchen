"use client";

import Container from "../global/Container";
import Link from "next/link";
import SideMenu from "./SideMenu";
import Button from "../global/Button";
import { usePathname } from "next/navigation";
import AnimatedComp from "../animation/AnimateComp";

const Navbar = () => {
  const pathname = usePathname();

  const navLinks = [
    { tab: "Home", href: "/main/home" },
    { tab: "Explore", href: "/main/explore" },
    { tab: "My Orders", href: "/main/orders" },
    { tab: "Account", href: "/main/account" },
  ];

  return (
    <nav className="h-10 bg-white fixed left-0 right-0 top-0 xl:h-18 z-20  ">
      <Container className="flex justify-between items-center h-full  ">
        <Link
          href={"/main/home"}
          className=" text-2xl xl:text-[40px] font-island-moments font-normal text-primary-orange"
        >
          Chuks Kitchen
        </Link>
        <div className="xl:hidden">
          <SideMenu navLinks={navLinks} pathname={pathname} />
        </div>
        <div className="hidden xl:flex gap-35">
          {navLinks.map((link) => (
            <Link
              className={`text-base font-inter font-medium text-primary-black ${pathname === link.href ? "text-primary-orange" : ""} `}
              href={link.href}
              key={link.href}
            >
              {link.tab}
            </Link>
          ))}
        </div>
        <AnimatedComp className="" hover="shrink" duration={1.2}>
          <Button
            page="/signin"
            text="Login"
            className=" hidden xl:flex text-base w-36 h-12 text-white font-inter font-semibold"
          />
        </AnimatedComp>
      </Container>
    </nav>
  );
};

export default Navbar;
