import Image from "next/image";
import React from "react";

const Home = () => {
  return (
    <div className="h-screen w-full container mx-auto flex items-center justify-between" id="home">
      <div className="w-[700px]">
        <h3 className="text-[32px] font-secondary">HELLO</h3>
        <h2 className="text-[64px] my-2.5 font-semibold font-secondary">
          I’m Kocherga Kostia
        </h2>
        <h2 className="text-[64px] my-2.5 font-semibold font-secondary">
          A{" "}
          <span className="bg-linear-to-r from-[#BBF452] to-[#FFE66D] bg-clip-text text-transparent">
            Web Developer
          </span>
        </h2>
        <p className="text-md my-5">
          A personal portfolio is a collection of your work, achievements, and
          skills that highlights your abilities and professional growth.
        </p>
      </div>
      <div className="w-[500px] h-[500px] relative rounded-full overflow-hidden">
        <Image
          src="/assets/my-icon.jpg"
          alt="My Icon"
          fill
          priority
          quality={100}
          className="object-contain"
        />
      </div>
    </div>
  );
};

export default Home;
