

const CheckedInputs = ({value, label}: {value: string; label: string;}) => {
  return (
    <label className=" group flex items-center gap-1 cursor-pointer font-inter">
      <input type="radio" name="plan" value={value} className="peer hidden" />
      <div className=" w-4 h-4 rounded-full border-2 border-[#ACACAC] group-[&:has(:checked)]:border-[#2FBD6A] flex items-center justify-center">
        <div className="w-2 h-2 rounded-full bg-[#2FBD6A] opacity-0 group-[&:has(:checked)]:opacity-100 "></div>
      </div>
      <span className="text-base font-medium text-[#ACACAC] peer-checked:text-[#0A0D13]">
        {label}
      </span>
    </label>
  );
};

export default CheckedInputs;
