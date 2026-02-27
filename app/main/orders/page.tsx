"use client";

import { useState } from "react";

import Button from "@/components/global/Button";
import Container from "@/components/global/Container";

import { Input } from "@/components/signup_in/Input";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import AnimatedComp from "@/components/animation/AnimateComp";

const page = () => {
  const [value, setValue] = useState("");

  return (
    <div className="bg-soft-gray pt-10 xl:pt-28 pb-30">
      <AnimatedComp variant="blurIn">
        <Container className="bg-white pt-6 pb-4 px-2 max-w-171 rounded-sm">
          <p className=" text-3xl pb-3 font-bold font-inter">Order Summary</p>
          <Separator className="bg-[#BDBDBD] h-px" />
          <p className="font-inter xl:text-2xl mt-5 font-semibold">
            Add a promo code
          </p>
          <div className="mt-2 flex gap-2">
            <Input
              className="h-12 pl-2 min-w-36 flex-1 xl:flex-3"
              placeholder="Enter Code here"
              type="text"
              name="promo"
              id="promo"
              value={value}
              onchange={setValue}
            />
            <AnimatedComp hover="grow">
              <Button text="Login" className="w-45 h-12 flex-1 " />
            </AnimatedComp>
          </div>
          <div className="font-inter pt-8 pb-3 flex flex-col gap-2 font-medium text-[#4B5563] ">
            <div className="flex justify-between">
              <p className="">Subtotal</p>
              <p>₦9,200</p>
            </div>
            <div className="flex justify-between">
              <p className="">Delivery Fee</p>
              <p>₦500</p>
            </div>
            <div className="flex justify-between">
              <p className="">Service Fee</p>
              <p>₦200</p>
            </div>
            <div className="flex justify-between">
              <p className="">Tax</p>
              <p>₦0</p>
            </div>
          </div>
          <Separator className="bg-[#BDBDBD] h-px" />
          <div className="font-inter pt-10 pb-6 flex justify-between">
            <p className=" text-2xl font-bold text-primary-black">Total</p>
            <p className=" text-2xl font-bold text-primary-black">₦9,900</p>
          </div>
          <div className="grid grid-cols-2">
            <AnimatedComp className="w-full" hover="grow">
              <Button
                page="/main/delivery"
                text="Delivery"
                className=" rounded-r-none h-12"
              />
            </AnimatedComp>
            <AnimatedComp hover="grow">
              <Button
                text="Pick up"
                className=" rounded-l-none bg-[#BDBDBD] h-12"
              />
            </AnimatedComp>
          </div>
          <p className="font-inter xl:text-2xl pt-6 pb-3 font-semibold">
            Special Instruction for restaurants
          </p>
          <textarea
            className="h-31 w-full mb-4 pl-2 outline-none border border-[#BDBDBD] rounded-sm"
            name="info"
            id="info"
            placeholder="E.g no onion, food is too spicy, food is too hot hhhhhhhhhh
        food is tasty"
          ></textarea>
          <AnimatedComp hover="grow">
            <Button
              page="/main/payment"
              text="Proceed to Checkout"
              className=" h-15"
            />
          </AnimatedComp>
        </Container>
      </AnimatedComp>
    </div>
  );
};

export default page;
