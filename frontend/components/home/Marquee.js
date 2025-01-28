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
            <img src="/home/marquee/Bosch.svg" alt="Appliance repair" className="h-4 md:h-6" />
          </div>
          <div className="mx-10">
            <img src="/home/marquee/sharp.svg" alt="Appliance repair" className="h-4 md:h-6" />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/panasonic.svg"
              alt="Appliance repair"
              className="h-10 md:h-6"
            />
          </div>
          <div className="mx-16">
            <img src="/home/marquee/miele.svg" alt="Miele" className="h-4 md:h-6" />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/Kitchenaid.svg"
              alt="Appliance repair"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/amana.svg"
              alt="KitchenAid"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/asko.svg"
              alt="Appliance repair"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/broan.svg"
              alt="Appliance repair"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/gaggenau.svg"
              alt="Appliance repair"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/carrier.svg"
              alt="Appliance repair"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/chef.svg"
              alt="Appliance repair"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/faber.svg"
              alt="Appliance repair"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/fisher.svg"
              alt="Appliance repair"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          
          
          <div className="mx-16">
            <img
              src="/home/marquee/haier.svg"
              alt="Appliance repair"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/kwc.svg"
              alt="Appliance repair"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/lg.svg"
              alt="Appliance repair"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/maytag.svg"
              alt="Appliance repair"
              className="h-10 md:h-10 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/frigidaire.svg"
              alt="Appliance repair"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/pool.svg"
              alt="Appliance repair"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          
          <div className="mx-16">
            <img
              src="/home/marquee/thermador.svg"
              alt="Appliance repair"
              className="h-10 md:h-6 object-cover"
            />
          </div>
          <div className="mx-16">
            <img
              src="/home/marquee/wolf.svg"
              alt="Appliance repair"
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
