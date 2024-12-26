import React from "react";
import Image from "next/image";

const Marquee = () => {

  return (
    <div className="py-10 my-16 w-full">
      {/* <Slider {...settings}> */}
        <div>
          <img
            src="/home/marquee/Bosch.png"
            alt="Bosch"
            className="h-10"
          />
        </div>
        <div>
          <img
            src="/home/marquee/sharp.png"
            alt="Sharp"
            className="h-10"
          />
        </div>
        <div>
          <img
            src="/home/marquee/panasonic.png"
            alt="Panasonic"
            className="h-10"
          />
        </div>
        <div>
          <img
            src="/home/marquee/miele.png"
            alt="Miele"
            className="h-10"
          />
        </div>
        <div>
          <img
            src="/home/marquee/kitchenaid.png"
            alt="KitchenAid"
            className="h-10 object-cover"
          />
        </div>
      {/* </Slider> */}
    </div>
  );
};

export default Marquee;
