import Image from "next/image";

const FreshComp = ({text}: {text: string}) => {
  return (
    <div className="h-14 xl:h-13 pl-2 xl:pl-0 bg-soft-gray xl:bg-transparent flex items-center gap-3 rounded-lg">
      <div className="w-11 h-11 flex justify-center items-center rounded-xl bg-[#FFE1C4]">
        <Image
          src={"/welcomePage/fork-knife-fill.png"}
          alt="fork knife"
          width={24}
          height={24}
          className="w-6 h-6"
        />
      </div>
      <p className="text-base font-medium font-inter text-black">
        {text}
      </p>
    </div>
  );
}

export default FreshComp
