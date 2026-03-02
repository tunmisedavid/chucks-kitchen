"use client";

import Navbar from "@/components/nav/Navbar";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Navbar />
      <main className=" mt-10 xl:mt-18">{children}</main>
    </>
  );
};

export default layout;
