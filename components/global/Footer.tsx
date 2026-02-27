"use client";

import Link from "next/link";
import { FaArrowUpLong } from "react-icons/fa6";
import Container from "./Container";
import { scrtollToTop } from "@/utils/scrollToTop";

const Footer = () => {
  return (
    <div className="bg-[#61402e] text-white">
      <Container className="pt-8 xl:pt-14 pb-8 xl:pb-14 ">
        <div className="xl:flex justify-between gap-6">
          <div>
            <h2 className=" text-3xl xl:text-4xl text-primary-orange font-normal font-island-moments">
              Chuks Kitchen
            </h2>
            <p className=" text-xl xl:text-2xl xl:w-56 xl:mt-1 font-jost text-white font-normal ">
              Bringing the authentic flavors of Nigerian home cooking to your
              table, with passion and care.
            </p>
          </div>
          <div className="mt-5 xl:mt-0 flex flex-col gap-1 xl:gap-3">
            <h4 className=" text-xl xl:text-2xl font-jost font-normal text-white">
              Quick Links
            </h4>
            <Link
              className="text-xs font-normal font-poppins text-white"
              href={"/main/home"}
            >
              Home
            </Link>
            <Link
              className="text-xs font-normal font-poppins text-white"
              href={"/main/explore"}
            >
              Explore
            </Link>
            <Link
              className="text-xs font-normal font-poppins text-white"
              href={"/main/orders"}
            >
              My Order
            </Link>
            <Link
              className="text-xs font-normal font-poppins text-white"
              href={"/main/account"}
            >
              Account
            </Link>
            <Link
              className="text-xs font-normal font-poppins text-white"
              href={""}
            >
              Contact
            </Link>
          </div>
          <div className="mt-5 xl:mt-0 flex flex-col gap-1 xl:gap-3">
            <h4 className=" text-xl xl:text-2xl font-jost font-normal text-white">
              Contact Us
            </h4>
            <Link
              className="text-xs font-normal font-poppins text-white"
              href={""}
            >
              +234 801 234 5678 123
            </Link>
            <Link
              className="text-xs font-normal font-poppins text-white"
              href={""}
            >
              hello@chukskitchen.com
            </Link>
            <Link
              className="text-xs font-normal font-poppins text-white"
              href={""}
            >
              Taste Blvd, Lagos, Nigeriat
            </Link>
          </div>
          <div className="mt-5 xl:mt-0 flex flex-col gap-1 xl:gap-3">
            <Link
              className="text-xs font-normal font-poppins text-white"
              href={""}
            >
              Facebook
            </Link>
            <Link
              className="text-xs font-normal font-poppins text-white"
              href={""}
            >
              Twitter
            </Link>
            <Link
              className="text-xs font-normal font-poppins text-white"
              href={""}
            >
              Linkedin
            </Link>
            <Link
              className="text-xs font-normal font-poppins text-white"
              href={""}
            >
              Instagram
            </Link>
          </div>
        </div>
        <div className="mt-14 flex items-center justify-between">
          <p className="text-xs font-normal font-poppins">
            © 2020 Lift Media. All rights reserved.
          </p>
          <div
            onClick={scrtollToTop}
            className="w-9 xl:w-11 h-9 xl:h-11 cursor-pointer flex items-center justify-center rounded-full bg-[#0081FE]"
          >
            <FaArrowUpLong className="text-white text-xl xl:text-2xl" />
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Footer;
