"use client";

import { useState } from "react";

import Container from "@/components/global/Container";
import { Input, InputMail } from "@/components/signup_in/Input";
import Button from "@/components/global/Button";
import CheckedInputs from "@/components/payment/CheckedInputs";
import Link from "next/link";
import AnimatedComp from "@/components/animation/AnimateComp";

const page = () => {
  const [cardNumvalue, setCardNumValue] = useState("");

  return (
    <div className="bg-soft-gray pt-10 xl:pt-28 pb-10 xl:pb-40">
      <AnimatedComp variant="blurIn">
        <Container className="bg-white pt-6 pb-4 px-2 font-inter max-w-158 rounded-sm">
          <p className=" text-3xl mb-4 font-bold">Payment</p>
          <hr className=" border-[#BDBDBD]" />
          <p className="text-xl mt-3 font-semibold text-[#0A0D13]">Pay With:</p>
          <div className="mt-4 mb-8 flex justify-between">
            <CheckedInputs value="card" label="Card" />
            <CheckedInputs value=" bank " label="Bank" />
            <CheckedInputs value="transfer" label="Transfer" />
          </div>
          <label
            htmlFor="cardnumber"
            className="text-base font-medium text-[#0A0D13]"
          >
            Card Number
          </label>
          <Input
            value={cardNumvalue}
            onchange={setCardNumValue}
            placeholder="1234  5678  9101  1121"
            className=" pl-4 h-11 rounded-sm mt-2 mb-4 placeholder:text-[#ACACAC] border-[#ACACAC]"
            type="text"
            name="cardnumber"
            id="cardnumber"
          />
          <div className="flex gap-4">
            <div className="flex-1">
              <label
                htmlFor="cardnumber"
                className="text-base font-medium text-[#0A0D13] "
              >
                Expiration Date
              </label>
              <Input
                value={cardNumvalue}
                onchange={setCardNumValue}
                className="pl-4 h-11 rounded-sm mt-2 placeholder:text-[#ACACAC] border-[#ACACAC]"
                placeholder="MM/YY"
                type="text"
                name="expr"
                id="expr"
              />
            </div>
            <div className="flex-1">
              <label
                htmlFor="cardnumber"
                className="text-base font-medium text-[#0A0D13]"
              >
                CVV
              </label>
              <Input
                value={cardNumvalue}
                onchange={setCardNumValue}
                placeholder="123"
                className="pl-4 h-11 rounded-sm mt-2 placeholder:text-[#ACACAC] border-[#ACACAC]"
                type="text"
                name="cvv"
                id="cvv"
              />
            </div>
          </div>
          <div className=" mt-2 mb-8 flex items-center gap-3">
            <input className="w-4 h-4" type="checkbox" name="save" id="save" />
            <label className="font-normal text-[#ACACAC]" htmlFor="save">
              Save Card details
            </label>
          </div>
          <Button page="/main/success" className="h-14.5" text="Pay ₦9,900" />
          <p className="text-sm mt-3 font-normal text-[#ACACAC]">
            Your personal data will be used to process your order, support your
            experience throughout this website, and for other purposes described
            in our privacy policy.
          </p>
        </Container>
      </AnimatedComp>
    </div>
  );
};

export default page;
