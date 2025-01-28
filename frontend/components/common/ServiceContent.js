import React from "react";

const ServiceContent = ({
  title,
  description,
}) => {
  return (
    <div className="py-10  px-6 max-w-[90%] mx-auto lg:py-16 space-y-7">
      <h2 className="text-2xl lg:text-3xl font-bold text-primary">{title}</h2>
      <div>{description}
      <button
            href="tel:703-680-3008"
            className="bg-primary w-fit  text-xs font-bold sm:text-lg mt-10 ml-auto mr-3 text-white px-6 py-1 rounded"
          >
            Call Now
          </button>
      </div>
    </div>
  );
};

export default ServiceContent;
