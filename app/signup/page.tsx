import AnimatedComp from "@/components/animation/AnimateComp";
import Button from "@/components/global/Button";
import Container from "@/components/global/Container";
import {
  InputMail,
  InputNumber,
  InputPassword,
} from "@/components/signup_in/Input";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import Link from "next/link";

const SignUpPage = () => {
  return (
    <main className="xl:grid grid-cols-2 xl:bg-soft-gray ">
      <div className="hidden xl:flex relative">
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
        <div className="bg-[#FF7A18B2] text-white flex flex-col justify-center items-center gap-8 absolute top-0 left-0 right-0 bottom-0">
          <p className="text-5xl font-bold font-inter">Chuks Kitchen</p>
          <p className="text-2xl font-medium font-inter w-100 text-center">
            Your journey to delicious, authentic Nigerian meals starts here.
            Sign up or log in to order your favorites today!
          </p>
        </div>
      </div>
      <AnimatedComp variant="slideUpBlur" duration={1.2}>
        <Container className="mt-8 mb-10 xl:mb-0 w-9/12 max-w-5xl xl:max-w-3xl xl:flex flex-col justify-center ">
          <p className=" text-[40px] text-center font-island-moments font-normal text-primary-orange">
            Chuks Kitchen
          </p>
          <p className="text-2xl text-center leading-3 font-inter font-semibold text-black ">
            Create Your Account
          </p>
          <form className="mt-6" action="">
            <InputMail name="Email" />
            <InputNumber />
            <InputPassword placeholder="QWE123#" />
            <InputPassword name="Confirm Password" placeholder="QWE123#" />
            <div className="mt-2 mb-3 flex items-center gap-2">
              <input type="checkbox" name="terms" id="terms" />
              <p className="text-sm font-inter font-normal">
                I agree to the
                <span className="text-primary-blue">
                  Terms & Conditions
                </span>{" "}
                and
                <span className="text-primary-blue">Privacy Policy</span>
              </p>
            </div>
            <Button
              page="/main/home"
              className="text-base w-full h-12 rounded-lg font-inter"
              text="Continue"
            />
          </form>
          <div className="flex items-center gap-10 mt-2 mb-6">
            <Separator className="bg-[#EEF0F4] h-px flex-1 w-10 " />
            <p className="text-xs text-center font-inter font-normal text-primary-black">
              Or continue with
            </p>
            <Separator className="bg-[#EEF0F4] flex-1 h-px w-26 " />
          </div>
          <Button className=" rounded-sm  h-11  border border-[#BDBDBD] bg-transparent  ">
            <Image
              alt="google logo"
              src={"/signin/google.png"}
              width={35}
              height={20}
              className=""
            />
            <p className=" text-sm text-[#3B4758] font-roboto font-normal">
              Continue with Google
            </p>
          </Button>
          <Button className=" rounded-sm mt-5 h-11  border border-[#BDBDBD] bg-transparent  ">
            <Image
              alt="facebook logo"
              src={"/signin/facebook.png"}
              width={40}
              height={20}
              className=" ml-3"
            />
            <p className=" text-sm -ml-1 text-[#3B4758] font-roboto font-normal">
              Continue with Facebook
            </p>
          </Button>
          <div className="text-xs mt-3 text-[#616161] text-center font-normal font-inter">
            Already have an account?
            <Link href={"/signin"} className="text-[#1C7FF9] pl-1">
              Sign in
            </Link>
          </div>
        </Container>
      </AnimatedComp>
    </main>
  );
};

export default SignUpPage;
