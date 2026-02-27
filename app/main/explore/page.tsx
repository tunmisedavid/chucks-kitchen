import AnimatedComp from "@/components/animation/AnimateComp";
import ExploreCard from "@/components/explore/ExploreCard";
import Container from "@/components/global/Container";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";
import { LuListFilter } from "react-icons/lu";

const page = () => {
  return (
    <main className="bg-soft-gray">
      <div className="relative">
        <AnimatedComp variant="blurIn" duration={0.8}>
          <Image
            src={"/explore/explore-desk.png"}
            alt="explore page image"
            width={1444}
            height={600}
            className=" hidden xl:flex w-full h-auto"
          />
        </AnimatedComp>
        <AnimatedComp variant="blurIn" duration={0.8}>
          <Image
            src={"/explore/explore-mobile.png"}
            alt="explore page image"
            width={390}
            height={496}
            className=" xl:hidden flex w-full h-auto"
          />
        </AnimatedComp>
        <Container className=" text-white absolute top-0 left-0 right-0 bottom-0 flex flex-col justify-center gap-5 xl:gap-7">
          <p className="text-3xl xl:text-5xl font-inter font-bold">
            Chuks Kitchen
          </p>
          <p className="text-base xl:text-2xl font-inter font-medium">
            Chuks Kitchen Nigerian Home Cooking 4.8 (1.2k)
          </p>
        </Container>
      </div>
      <Container className="my-10 bg-white">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant={"ghost"} size={"default"}>
              <LuListFilter className=" w-10 text-primary-black" />
              <p className="text-2xl font-inter font-semibold">
                Menu Categories
              </p>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className=" w-screen bg-soft-gray rounded-none p-0 ">
            <Tabs
              defaultChecked={false}
              defaultValue="popular"
              className=" w-full xl:w-11/12 max-w-7xl mx-auto h-80 bg-white flex"
            >
              <TabsList className="flex flex-col w-full justify-start h-full p-0">
                <TabsTrigger
                  className="text-2xl font-inter font-medium justify-start w-full rounded-none h-14 data-[state=active]:bg-[#FFE1C4] data-[state=active]:border-l-4 data-[state=active]:border-primary-orange"
                  value="popular"
                >
                  Popular
                </TabsTrigger>
                <TabsTrigger
                  className="text-2xl font-inter font-medium justify-start w-full rounded-none h-14 data-[state=active]:bg-[#FFE1C4] data-[state=active]:border-l-4 data-[state=active]:border-primary-orange"
                  value="jollof"
                >
                  Jollof Rice & Entrees
                </TabsTrigger>
                <TabsTrigger
                  className="text-2xl font-inter font-medium justify-start w-full rounded-none h-14 data-[state=active]:bg-[#FFE1C4] data-[state=active]:border-l-4 data-[state=active]:border-primary-orange"
                  value="swallow"
                >
                  Swallow & Soups
                </TabsTrigger>
                <TabsTrigger
                  className="text-2xl font-inter font-medium justify-start w-full rounded-none h-14 data-[state=active]:bg-[#FFE1C4] data-[state=active]:border-l-4 data-[state=active]:border-primary-orange"
                  value="grills"
                >
                  Grills & sides
                </TabsTrigger>
                <TabsTrigger
                  className="text-2xl font-inter font-medium justify-start w-full rounded-none h-14 data-[state=active]:bg-[#FFE1C4] data-[state=active]:border-l-4 data-[state=active]:border-primary-orange"
                  value="beverages"
                >
                  Beverages
                </TabsTrigger>
                <TabsTrigger
                  className="text-2xl font-inter font-medium justify-start w-full rounded-none h-14 data-[state=active]:bg-[#FFE1C4] data-[state=active]:border-l-4 data-[state=active]:border-primary-orange"
                  value="desserts"
                >
                  Desserts
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </DropdownMenuContent>
        </DropdownMenu>
      </Container>
      <div className="bg-soft-gray py-7">
        <Container className="">
          <div className="mb-8 ">
            <AnimatedComp variant="zoomIn" duration={0.8}>
              <p className="text-base xl:text-3xl font-inter font-semibold xl:font-bold mb-1 xl:mb-4">
                Popular
              </p>
            </AnimatedComp>
            <AnimatedComp variant="slideUpBlur" duration={0.8}>
              <div className="flex flex-col xl:grid xl:grid-cols-3 gap-5">
                <ExploreCard
                  src="/explore/jollof2.png"
                  src2="/explore/jollof-dek.png"
                  alt="jollof rice and chicken"
                  header="Jollof Rice & Fried Chicken"
                  info="Our signature Jollof rice, served with crispy fried chicken and plantain."
                  price="₦3,500"
                />
                <ExploreCard
                  src="/explore/peppersoup2.png"
                  src2="/explore/swallow-desk.png"
                  alt="jollof rice and chicken"
                  header="Jollof Rice & Fried Chicken"
                  info="Our signature Jollof rice, served with crispy fried chicken and plantain."
                  price="₦3,500"
                />
                <ExploreCard
                  src="/explore/exp-pounded.png"
                  src2="/explore/swallow2-desk.png"
                  alt="Eba & Egusi Soup (Goat Meat)"
                  header="Eba & Egusi Soup (Goat Meat)"
                  info="Our signature Jollof rice, served with crispy fried chicken and plantain."
                  price="₦3,500"
                />
                <ExploreCard
                  src="/explore/jollof2.png"
                  src2="/explore/snail.png"
                  alt="jollof rice and chicken"
                  header="Jollof Rice & Fried Chicken"
                  info="Our signature Jollof rice, served with crispy fried chicken and plantain."
                  price="₦3,500"
                />
                <ExploreCard
                  src="/explore/peppersoup2.png"
                  src2="/explore/tilapia-desk.png"
                  alt="jollof rice and chicken"
                  header="Jollof Rice & Fried Chicken"
                  info="Our signature Jollof rice, served with crispy fried chicken and plantain."
                  price="₦3,500"
                />
                <ExploreCard
                  src="/explore/exp-pounded.png"
                  src2="/explore/jollof-dek.png"
                  alt="Eba & Egusi Soup (Goat Meat)"
                  header="Eba & Egusi Soup (Goat Meat)"
                  info="Our signature Jollof rice, served with crispy fried chicken and plantain."
                  price="₦3,500"
                />
              </div>
              <p className="text-base xl:hidden mt-4 text-center font-inter font-normal text-primary-blue">
                View All Categories
              </p>
            </AnimatedComp>
          </div>
          <div className="mb-8 ">
            <AnimatedComp variant="zoomIn" duration={0.8}>
              <p className="text-base xl:text-3xl font-inter font-semibold xl:font-bold mb-1 xl:mb-4">
                Jollof Rice & Entrees
              </p>
            </AnimatedComp>
            <AnimatedComp variant="slideUpBlur" duration={0.8}>
              <div className="flex flex-col xl:grid xl:grid-cols-3 gap-5">
                <ExploreCard
                  src="/explore/jollof2.png"
                  src2="/explore/jollof-desk3.png"
                  alt="jollof rice and chicken"
                  header="Jollof Rice & Fried Chicken"
                  info="Our signature Jollof rice, served with crispy fried chicken and plantain."
                  price="₦3,500"
                />
                <ExploreCard
                  src="/explore/peppersoup2.png"
                  src2="/explore/jollof-dek.png"
                  alt="jollof rice and chicken"
                  header="Jollof Rice & Fried Chicken"
                  info="Our signature Jollof rice, served with crispy fried chicken and plantain."
                  price="₦3,500"
                />
                <ExploreCard
                  src="/explore/exp-pounded.png"
                  src2="/explore/jollof-dek.png"
                  alt="Eba & Egusi Soup (Goat Meat)"
                  header="Eba & Egusi Soup (Goat Meat)"
                  info="Our signature Jollof rice, served with crispy fried chicken and plantain."
                  price="₦3,500"
                />
              </div>
              <p className="text-base xl:hidden mt-4 text-center font-inter font-normal text-primary-blue">
                View All Categories
              </p>
            </AnimatedComp>
          </div>
          <div className="mb-4 ">
            <AnimatedComp variant="zoomIn" duration={0.8}>
              <p className="text-base xl:text-3xl font-inter font-semibold xl:font-bold mb-1 xl:mb-4">
                Swallows & soup
              </p>
            </AnimatedComp>
            <AnimatedComp variant="slideUpBlur" duration={0.8}>
              <div className="flex flex-col xl:grid xl:grid-cols-3 gap-5">
                <ExploreCard
                  src="/explore/jollof2.png"
                  src2="/explore/swallow1-desk.png"
                  alt="jollof rice and chicken"
                  header="Jollof Rice & Fried Chicken"
                  info="Our signature Jollof rice, served with crispy fried chicken and plantain."
                  price="₦3,500"
                />
                <ExploreCard
                  src="/explore/peppersoup2.png"
                  src2="/explore/swallow3-desk.png"
                  alt="jollof rice and chicken"
                  header="Jollof Rice & Fried Chicken"
                  info="Our signature Jollof rice, served with crispy fried chicken and plantain."
                  price="₦3,500"
                />
                <ExploreCard
                  src="/explore/exp-pounded.png"
                  src2="/explore/swallow3-desk.png"
                  alt="Eba & Egusi Soup (Goat Meat)"
                  header="Eba & Egusi Soup (Goat Meat)"
                  info="Our signature Jollof rice, served with crispy fried chicken and plantain."
                  price="₦3,500"
                />
              </div>
              <p className="text-base xl:hidden mt-4 text-center font-inter font-normal text-primary-blue">
                View All Categories
              </p>
            </AnimatedComp>
          </div>
        </Container>
      </div>
    </main>
  );
};

export default page;
