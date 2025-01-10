"use client";
import React from "react";
import Image from "next/image";
import Marquee from "react-fast-marquee";

const Marquees = () => {

  return (
    <div
      className="py-5 my-10 sm:my-16"
      style={{
        background:
          "radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(245,253,250,1) 51%)",
      }}
    >
      <div
        className="md:block w-[90%] mx-auto  shadow-primary h-[2px]"
        style={{
          background:
            "linear-gradient(90deg, rgba(255,255,255,1) 0%, rgba(31,115,89,1) 19%, rgba(31,115,89,1) 80%, rgba(255,255,255,1) 100%)",
        }}
      ></div>
      <div className="my-6 sm:my-8 w-full">
        <Marquee pauseOnHover={true} speed={200}>
          <div className="mx-16">
            <img src="/home/marquee/Bosch.png" alt="Bosch" className="h-4 md:h-6" />
          </div>
          <div className="mx-10">
            <img src="/home/marquee/sharp.png" alt="Sharp" className="h-4 md:h-6" />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/panasonic.png"
              alt="Panasonic"
              className="h-10 md:h-6"
            />
          </div>
          <div className="mx-16">
            <img src="/home/marquee/miele.png" alt="Miele" className="h-4 md:h-6" />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/kitchenaid.png"
              alt="KitchenAid"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/amana.png"
              alt="KitchenAid"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/asko.png"
              alt="KitchenAid"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/broan.png"
              alt="KitchenAid"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/gaggenau.png"
              alt="KitchenAid"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/carrier.png"
              alt="KitchenAid"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/chef.png"
              alt="KitchenAid"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/faber.png"
              alt="KitchenAid"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/fisher.png"
              alt="KitchenAid"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          
          
          <div className="mx-16">
            <img
              src="/home/marquee/haier.png"
              alt="KitchenAid"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/kwc.png"
              alt="KitchenAid"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/lg.png"
              alt="KitchenAid"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/maytag.png"
              alt="KitchenAid"
              className="h-10 md:h-10 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/frigidaire.png"
              alt="KitchenAid"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/pool.png"
              alt="KitchenAid"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          
          <div className="mx-16">
            <img
              src="/home/marquee/thermador.png"
              alt="KitchenAid"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/wolf.png"
              alt="KitchenAid"
              className="h-10 md:h-6 object-cover"
            />
          </div>
        </Marquee>
      </div>
      <div
        className="md:block w-[90%] mx-auto  shadow-primary h-[2px]"
        style={{
          background:
            "linear-gradient(90deg, rgba(255,255,255,1) 0%, rgba(31,115,89,1) 19%, rgba(31,115,89,1) 80%, rgba(255,255,255,1) 100%)",
        }}
      ></div>
    </div>
  );
};

export default Marquees;
