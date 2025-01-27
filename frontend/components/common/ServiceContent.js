import React from "react";

const ServiceContent = ({
  title,
  description,
}) => {
  return (
    <div className="py-10 px-6 max-w-[90%] mx-auto lg:py-16 space-y-7">
      <h2 className="text-2xl font-bold text-primary">{title}</h2>
      <div>{description}</div>
    </div>
  );
};

export default ServiceContent;
