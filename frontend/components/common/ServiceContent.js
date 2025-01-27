import React from "react";

const ServiceContent = ({
  title,
  description,
}) => {
  return (
    <div className="py-10 px-6 max-w-[90%] mx-auto lg:py-16 space-y-7">
      <h2 className="text-2xl font-bold text-primary">{title}</h2>
      <div>
        {description}
      </div>
      {/* <p className="text-gray-700 text-lg leading-relaxed">{description}</p>
      <h3 className="text-xl font-medium text-primary">{subtitle}</h3>
      <ul className="space-y-4 list-disc ml-10 ">
        {listItems.map((item, index) => (
          <li
            key={index}
            className="text-gray-700 text-base leading-relaxed"
          >
            {item}
          </li>
        ))}
      </ul>
      <p className="text-primary text-lg font-medium leading-relaxed">
        {highlightText}
      </p> */}
    </div>
  );
};

export default ServiceContent;
