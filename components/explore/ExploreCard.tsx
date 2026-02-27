import Image from "next/image"
import { GoPlus } from "react-icons/go";

const ExploreCard = ({src, src2, alt, header, info,  price}: {src: string, src2:string; alt: string, header: string, info: string, price: string}) => {
  return (
    <div className=" flex xl:flex-col gap-2 xl:gap-6 w-full bg-white rounded-md xl:rounded-lg p-2 xl:p-0">
      <Image
        className="xl:hidden"
        src={src}
        alt={alt}
        width={108}
        height={96}
      />
      <Image
        className="hidden xl:flex w-full h-auto"
        src={src2}
        alt={alt}
        width={412}
        height={222}
      />

      <div className="w-full flex flex-col xl:px-5 xl:pb-10 justify-between">
        <p className="text-base xl:text-2xl xl:mb-1 font-inter font-semibold text-primary-black">
          {header}
        </p>
        <p className="text-xs xl:text-base xl:mb-6 font-inter font-normal xl:font-medium text-primary-black">
          {info}
        </p>
        <div className="flex items-center justify-between w-full">
          <p className="text-base font-inter font-medium text-primary-orange">
            {price}
          </p>
          <div className="text-white w-5 xl:w-7 h-5 xl:h-7 rounded-full bg-primary-orange flex justify-center items-center">
            <GoPlus className="text-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExploreCard
