"use client";

import AnimatedComp from "@/components/animation/AnimateComp";
import Button from "@/components/global/Button";
import Container from "@/components/global/Container";
import Image from "next/image";
import { useEffect, useState } from "react";

const page = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const delay = 10000;

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, delay);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="grid place-items-center h-screen">
        <div className="relative w-12.5 h-12.5 flex justify-center items-center">
          <div className=" segment top-0 -translate-x-1/2 [animation-delay:0s] "></div>
          <div className=" segment top-0 -translate-x-1/2 rotate-45 [animation-delay:-0.125s] "></div>
          <div className=" segment top-0 -translate-x-1/2 rotate-90 [animation-delay:-0.25s] "></div>
          <div className=" segment top-0 -translate-x-1/2 rotate-135 [animation-delay:-0.375s] "></div>
          <div className=" segment top-0 -translate-x-1/2 rotate-180 [animation-delay:-0.5s] "></div>
          <div className=" segment top-0 -translate-x-1/2 rotate-225 [animation-delay:-0.625s] "></div>
          <div className=" segment top-0 -translate-x-1/2 rotate-270 [animation-delay:-0.75s] "></div>
          <div className=" segment top-0 -translate-x-1/2 rotate-315 [animation-delay:-0.875s] "></div>
        </div>
      </div>
    );
  }

  return (
    <div className="font-inter bg-soft-gray pt-10 xl:pt-25 pb-20 xl:pb-36">
      <AnimatedComp variant="slideUpBlur" duration={1.1}>
        <Container className="max-w-101">
          <div className="flex flex-col gap-40 w-full">
            <div className="w-full flex flex-col items-center gap-2">
              <Image
                src={"/success/Check icon.png"}
                alt="success icon"
                width={89}
                height={89}
                className="w-11 xl:w-20"
              />
              <p className="font-medium ">Order Placed Successfully!</p>
              <p className="font-normal">
                Your delicious Chuks Kitchen meal is on its way!
              </p>
            </div>
            <div className="w-full flex flex-col items-center">
              <p className=" text-2xl font-medium text-[#0A0D13]">
                Order #123RGR231567Y Confirmed
              </p>
              <Button className="h-14.5" text="Track Order" />
              <p className="font-medium my-4 text-[#9DA3A1]">
                Generate Receipt
              </p>
              <p className="font-medium text-primary-blue">
                Need help with your order?
              </p>
            </div>
          </div>
        </Container>
      </AnimatedComp>
    </div>
  );
};

export default page;
