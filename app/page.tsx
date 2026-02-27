import AnimatedComp from "@/components/animation/AnimateComp";
import AnimateText from "@/components/animation/AnimateText";
import Button from "@/components/global/Button";
import Container from "@/components/global/Container";
import FreshComp from "@/components/welcome/FreshComp";
import Image from "next/image";

export default function Welcome() {
  return (
    <main className="xl:grid xl:grid-cols-2 place-content-start ">
      <div className=" hidden xl:flex">
        <AnimatedComp variant="blurIn" duration={0.8}>
          <Image
            src={"/welcomePage/welcomePage-image.png"}
            alt="welcome page image"
            width={700}
            height={500}
            loading="eager"
            className="w-full h-auto "
          />
        </AnimatedComp>
      </div>
      <Container className="mb-10 xl:mb-0 xl:w-9/12 xl:max-w-3xl ">
        <section className="">
          <AnimatedComp variant="blurIn" duration={0.8}>
            <Image
              src={"/welcomePage/welcome-mobile-image.png"}
              alt="welcome page image"
              width={300}
              height={500}
              loading="eager"
              className=" xl:hidden mt-5 w-full h-auto"
            />
          </AnimatedComp>
        </section>
        <section>
          <AnimatedComp variant="slideUpBlur" duration={1.2}>
            <div className="xl:mt-5 xl:mb-32 xl:flex xl:justify-between items-center">
              <h1 className="text-4xl xl:text-[40px] font-island-moments font-normal text-primary-orange hidden xl:flex ">
                Chuks Kitchen
              </h1>
              <div className=" flex justify-end xl:justify-normal">
                <AnimatedComp hover="grow">
                  <Button
                    page="/signin"
                    text="Sign in"
                    className="h-11 xl:h-12.5 w-27 xl:w-38 rounded-md border-2 mt-6 xl:mt-0 font-inter text-primary-blue border-primary-blue bg-transparent "
                  />
                </AnimatedComp>
              </div>
            </div>
            <div>
              <h1 className="text-4xl mt-10 text-center font-island-moments font-normal text-primary-orange xl:hidden ">
                Chuks Kitchen
              </h1>
              <AnimatedComp variant="blurIn" delay={0.6}>
                <h2 className="text-[32px] mt-1 font-inter text-primary-black font-bold ">
                  Your Authentic Taste of Nigeria
                </h2>
              </AnimatedComp>
              <AnimateText
                as={"p"}
                text="Experience homemade flavors delivered fresh to your desk or
                home. We bring the rich culinary heritage of Nigeria right to
                your doorstep."
                speed={20}
                className="text-base h-17 xl:h-18.5 mt-2 xl:mt-3.5 leading-5 xl:leading-6 font-inter text-primary-black font-normal xl:font-medium"
              />
              <div className="mt-5 xl:mt-10 grid grid-cols-1 xl:grid-cols-2 gap-3">
                <FreshComp text="Freshly Prepared" />
                <FreshComp text="Support Local Business" />
                <FreshComp text="Fast & Reliable Delivery" />
              </div>
              <div className="mt-10 flex flex-col gap-3 xl:gap-8">
                <AnimatedComp hover="grow">
                  <Button
                    page="/main/explore"
                    text="Start Your Order"
                    className=" "
                  />
                </AnimatedComp>
                <AnimatedComp hover="grow">
                  <Button
                    page="/main/home"
                    text="Learn More About us"
                    className="  text-primary-blue bg-transparent border-primary-blue border-2 "
                  />
                </AnimatedComp>
              </div>
            </div>
            <div className="hidden xl:flex justify-center gap-5 mt-44 ">
              <p className=" text-sm text-primary-black font-medium font-inter cursor-pointer hover:underline">
                © 2024 Chuks Kitchen.
              </p>
              <p className=" text-sm text-soft-blue font-medium font-inter cursor-pointer hover:underline">
                Privacy Policy
              </p>
              <p className=" text-sm text-soft-blue font-medium font-inter cursor-pointer hover:underline">
                Terms of Service
              </p>
            </div>
          </AnimatedComp>
        </section>
      </Container>
    </main>
  );
}
