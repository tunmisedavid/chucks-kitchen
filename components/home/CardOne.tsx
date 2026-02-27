import Image from "next/image"

const CardOne = ({src, alt, text}: {src: string, alt: string, text: string}) => {
  return (
    <div className="bg-white shadow-sm pl-2 xl:p-0 pt-2 pb-5 xl:pb-14 flex gap-2 xl:gap-10 flex-col rounded-l-2xl xl:rounded-2xl">
      <Image src={src} alt={alt} width={350} height={222} className="w-full h-auto rounded-tl-2xl xl:rounded-t-2xl" />
      <p className="text-sm text-center font-medium font-inter text-primary-black">{text}</p>
    </div>
  )
}

export default CardOne
