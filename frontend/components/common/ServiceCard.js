import React from "react";

const ServiceCard = ({ image, icon, title, description }) => {
  return (
    <div className="relative bg-white shadow-lg rounded-lg overflow-hidden w-full max-w-xs mx-auto">
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 text-white">
        <div className="bg-green-600 p-3 rounded-full mb-3">
          <img src={icon} alt={`${title} Icon`} className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="text-sm">{description}</p>
      </div>
    </div>
  );
};

export default ServiceCard;
