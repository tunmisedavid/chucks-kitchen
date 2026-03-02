"use client";

import Image from "next/image";

import { IoIosSearch } from "react-icons/io";

import Button from "@/components/global/Button";
import Container from "@/components/global/Container";

import CardOne from "@/components/home/CardOne";
import CardTwo from "@/components/home/CardTwo";
import AnimatedComp from "@/components/animation/AnimateComp";

const page = () => {
  return (
    <div>
      <section className="relative">
        <AnimatedComp variant="blurIn" duration={0.8}>
          <Image
            width={1400}
            height={900}
            alt="home image"
            src={"/home/home-main-img-desk.png"}
            className=" w-97.5  xl:w-full h-192 xl:h-auto object-cover  "
          />
        </AnimatedComp>
        <Container className=" text-white absolute top-0 left-0 right-0 bottom-0 flex flex-col justify-center gap-5 xl:gap-7">
          <p className="text-3xl xl:text-5xl xl:w-200 font-inter font-bold">
            The Heart of Nigerian Home Cooking
          </p>
          <p className="text-base xl:text-3xl font-inter font-medium">
            Handcrafted with passion, delivered with care.
          </p>
          <AnimatedComp hover="grow" className="w-fit">
            <Button
              text="Discover what’s new"
              className="text-base w-50 h-12 font-inter font-semibold"
            />
          </AnimatedComp>
        </Container>
      </section>
      <main className="bg-soft-gray">
        <Container className="xl:w-10/12">
          <div className=" bg-white w-full h-9.5 xl:h-13 pl-4 mx-auto shadow-lg flex items-center gap-1 rounded-md -mt-5 xl:-mt-6 relative z-20">
            <IoIosSearch className=" w-8 text-2xl font-bold text-[#807373] " />
            <input
              className="border-none w-full border-transparent placeholder:text-primary-black focus:ring-0 focus:border-transparent focus:outline-none "
              placeholder="What are you craving for today?"
              type="text"
              name="search"
              id="search"
            />
          </div>
        </Container>
        <div className="flex flex-col gap-y-8 xl:py-10 py-18 xl:pt-20">
          <AnimatedComp variant="blurIn" duration={0.8}>
            <p className="text-2xl xl:text-3xl text-center font-inter font-semibold text-primary-black">
              Popular Categories
            </p>
          </AnimatedComp>
          <AnimatedComp variant="slideUpBlur" duration={1.2}>
            <div className=" w-11/12 xl:max-w-7xl ml-auto grid xl:grid-cols-3 xl:mx-auto gap-y-10 xl:gap-10 ">
              <CardOne
                src="/home/jollof.png"
                alt="jollof"
                text="Jollof Delights"
              />
              <CardOne
                src="/home/poundedyam.png"
                alt="swallow"
                text="Swallow & Soups"
              />
              <CardOne
                src="/home/grillmeat.png"
                alt="grilled meet"
                text="Grills & BBQ"
              />
              <CardOne
                src="/home/jollof.png"
                alt="jollof"
                text="Jollof Delights"
              />
              <CardOne
                src="/home/poundedyam.png"
                alt="swallow"
                text="Swallow & Soups"
              />
              <CardOne
                src="/home/grillmeat.png"
                alt="grilled meet"
                text="Grills & BBQ"
              />
            </div>
            <p className="text-base xl:hidden text-center font-inter font-normal text-primary-blue">
              View All Categories
            </p>
          </AnimatedComp>
        </div>
        <Container className="flex flex-col gap-y-8 py-18">
          <AnimatedComp variant="blurIn" duration={0.8}>
            <p className="text-2xl xl:text-3xl text-center font-inter font-semibold text-primary-black">
              Chef's Specials
            </p>
          </AnimatedComp>
          <AnimatedComp variant="slideUpBlur" duration={1.2}>
            <div className="grid xl:grid-cols-3 gap-y-10 xl:gap-10">
              <CardTwo
                src="/home/jollof.png"
                alt="jollof"
                heading="Jollof Rice & Fried Chicken"
                text="Our signature Jollof rice, cooked to 
                    perfection, served with succulent fried
                    chicken."
                price="₦3,500"
              />
              <CardTwo
                src="/home/peppersoup.png"
                alt="pepper soup"
                heading="Spicy Tilapia Pepper Soup"
                text="A comforting and spicy soup with tender tilapia fish, a true Nigerian delicacy."
                price="₦3,500"
              />
              <CardTwo
                src="/home/jollof.png"
                alt="jollof rice"
                heading="Jollof Rice & Fried Chicken"
                text="Our signature Jollof rice, cooked to 
              perfection, served with succulent fried
              chicken."
                price="₦3,500"
              />
              <CardTwo
                src="/home/jollof2.png"
                alt="jollof"
                heading="Jollof Rice & Fried Chicken"
                text="Our signature Jollof rice, cooked to 
              perfection, served with succulent fried
              chicken."
                price="₦3,500"
              />
              <CardTwo
                src="/home/peppersoup.png"
                alt="pepper soup"
                heading="Spicy Tilapia Pepper Soup"
                text="A comforting and spicy soup with tender tilapia fish, a true Nigerian delicacy."
                price="₦3,500"
              />
              <CardTwo
                src="/home/pounded.png"
                alt="jollof rice"
                heading="Jollof Rice & Fried Chicken"
                text="Our signature Jollof rice, cooked to 
              perfection, served with succulent fried
              chicken."
                price="₦3,500"
              />
            </div>
            <p className="text-base xl:hidden text-center font-inter font-normal text-primary-blue">
              View All Specials
            </p>
          </AnimatedComp>
        </Container>
        <div className="relative">
          <AnimatedComp variant="blurIn" duration={0.8}>
            <Image
              src={"/home/home-beans.png"}
              alt="beans"
              width={1440}
              height={610}
              className=" h-164 xl:h-auto w-96.5 xl:w-full object-cover "
            />
          </AnimatedComp>
          <Container className=" text-white font-inter flex flex-col justify-center gap-y-3 xl:gap-5 absolute top-0 left-0 bottom-0 right-0">
            <p className="text-3xl xl:text-5xl font-bold xl:font-extrabold ">
              Introducing Our New Menu Additions!
            </p>
            <div>
              <p className="text-xl xl:text-2xl font-semibold">
                Explore exciting new dishes, crafted with the freshest
              </p>
              <p className="text-xl xl:text-2xl font-semibold">
                ingredients and authentic Nigerian flavors. Limited time
              </p>
              <p className="text-xl xl:text-2xl font-semibold">offer!</p>
            </div>
            <AnimatedComp hover="grow" className="w-fit">
              <Button text="Discover what’s new" className="h-12 w-60" />
            </AnimatedComp>
          </Container>
        </div>
      </main>
    </div>
  );
};

export default page;
