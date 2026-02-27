import Image from "next/image";
import { CgClose } from "react-icons/cg";
import { GoDash, GoPlus } from "react-icons/go";



const CartCard = () => {
  return (
    <div className=" flex gap-2 px-2 py-3 border-[1.5px] rounded-sm border-[#BDBDBD] bg-white">
      <div>
        <Image src={"/cart/cart-food.png"} alt="food image" width={108} height={99} />
      </div>
      <div className="font-inter flex flex-col justify-between text-primary-black ">
        <p className=" font-semibold">Jollof Rice & Fried Chicken</p>
        <p className="text-xs font-normal">
          With Plaintain, extra pepper sauce
        </p>
        <div className="flex justify-between items-center">
          <div className="h-3 w-3 bg-[#BDBDBD] flex items-center justify-center rounded">
            <GoPlus className="" />
          </div>
          <p> 1</p>
          <div className="h-3 w-3 bg-[#BDBDBD] flex items-center justify-center rounded">
            <GoDash className=""/>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <p className="font-medium text-primary-orange">₦3,500</p>
          <div className="h-4 w-5 bg-primary-black flex items-center justify-center rounded">
            <CgClose className=" text-xs text-white" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartCard
