import Image from "next/image";
import Button from "../global/Button";

const CardTwo = ({
  src,
  alt,
  heading,
  text,
  price,
}: {
  src: string;
  alt: string;
  heading: string;
  text: string;
  price: string;
}) => {
  return (
    <div className="bg-white shadow-sm pb-10 rounded-2xl flex gap-6 flex-col">
      <Image
        src={src}
        alt={alt}
        width={350}
        height={222}
        className="w-full h-55 rounded-t-2xl"
      />
      <div className="flex gap-6 flex-col w-11/12 mx-auto">
        <div className="flex flex-col gap-2">
          <p className="text-2xl font-inter font-semibold text-primary-black">
            {heading}
          </p>
          <p className="text-base h-20 font-inter font-medium text-primary-black">
            {text}
          </p>
        </div>
        <div className=" flex justify-between items-center">
          <p className="text-base font-medium font-inter text-primary-orange">
            {price}
          </p>
          <Button text="Add to cart" className="w-38 h-12" />
        </div>
      </div>
    </div>
  );
};

export default CardTwo;
