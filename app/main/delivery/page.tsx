import AnimatedComp from "@/components/animation/AnimateComp";
import Container from "@/components/global/Container";
import { Separator } from "@/components/ui/separator";

const page = () => {
  return (
    <div className="bg-soft-gray pt-6 xl:pt-20 pb-10">
      <AnimatedComp variant="blurIn">
        <Container className="bg-white pt-9 pb-7 px-2 rounded-sm max-w-171 font-inter">
          <p className="text-3xl pb-3 font-bold">Delivery Details</p>
          <hr className=" border-[#BDBDBD] h-2" />
          <div className="relative mt-4 mb-8 border-[1.4px]  border-[#BDBDBD] rounded-sm">
            <textarea
              className=" text-sm xl:text-base h-25 w-2/3  mb-4 pl-2 outline-none placeholder:text-black placeholder:font-normal "
              name="address"
              id="address"
              placeholder="Home: 123 Main Street, Victoria Island, Lagos
          Apt 4B, Opposite Mega Plaza"
            />
            <button className="absolute right-3 top-1/3 border-none text-xs xl:text-base font-normal text-primary-blue">
              Change Address
            </button>
          </div>
          <label htmlFor="time" className="font-semibold xl:text-xl">
            Delivery Time
          </label>
          <textarea
            className=" text-sm h-10.5 w-full mt-2 mb-6 pl-2 outline-none border-[1.4px] border-[#BDBDBD] placeholder:text-black placeholder:font-normal rounded-sm"
            name="time"
            id="time"
            placeholder="ASAP(30-25)"
          />
          <label htmlFor="Instructions" className="font-semibold xl:text-xl">
            Delivery Instructions (Optional)
          </label>
          <textarea
            className=" text-sm h-18.5 w-full mt-2 mb-6 pl-2 outline-none border-[1.4px] border-[#BDBDBD] placeholder:text-black placeholder:font-normal rounded-sm"
            name="Instructions"
            id="Instructions"
            placeholder="E.g a at the front of the door, knock twice..................."
          />
          <label
            htmlFor="address"
            className="font-semibold xl:text-2xl font-inter"
          >
            Contact Address
          </label>
          <textarea
            className=" text-sm h-10.5 w-full mt-2 pl-2 outline-none border-[1.4px] border-[#BDBDBD] placeholder:text-black placeholder:font-normal rounded-sm"
            name="address"
            id="address"
            placeholder="+234 801 234 5678"
          />
        </Container>
      </AnimatedComp>
    </div>
  );
};

export default page;
