import AnimatedComp from "@/components/animation/AnimateComp";
import CartCard from "@/components/cart/CartCard";
import Container from "@/components/global/Container";
import { GoPlus } from "react-icons/go";

const page = () => {
  return (
    <div className="bg-soft-gray pt-10 xl:pt-16 pb-16 xl:pb-20">
      <AnimatedComp variant="slideUpBlur" duration={1.2}>
        <Container className="py-5 px-2 flex flex-col gap-3 bg-white rounded-lg">
          <p className=" text-3xl font-bold hidden xl:flex font-inter">
            Your Cart
          </p>
          <CartCard />
          <CartCard />
          <CartCard />
          <CartCard />
          <div className=" font-inter text-primary-blue flex items-center gap-2">
            <GoPlus className="font-extrabold text-2xl" />
            <p className="font-medium">Add more items from Chuks Kitchen</p>
          </div>
        </Container>
      </AnimatedComp>
    </div>
  );
};

export default page;
