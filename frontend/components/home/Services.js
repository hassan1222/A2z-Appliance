import React from 'react'
import ServiceCard from '../common/ServiceCard'
import Link from 'next/link';

export default function Services() {
    const services = [
        {id:1, url:"/refrigerator-repairing", icon:"/home/icons/service1.png", image:"https://medivo-app.s3.us-east-2.amazonaws.com/images/frizer.svg", title:"Refrigerator Repairing", desc:"A2Z Appliance Service provides expert refrigerator repair, ensuring efficient service by trained technicians to keep your food fresh."},
        {id:2, url:"/washer-&-dryer-repair", icon:"/home/icons/service2.png", image:"https://medivo-app.s3.us-east-2.amazonaws.com/images/washer.svg", title:"Washer & Dryer Repairing", desc:"A2Z Appliance Service offers expert washer and dryer repair, ensuring efficient service by trained technicians to keep everything running smoothly."},
        {id:3, url:"/microwave-repair", icon:"/home/icons/service3.png", image:"https://medivo-app.s3.us-east-2.amazonaws.com/images/oven.svg", title:"Microwave Repairing", desc:"A2Z Appliance Service specializes in microwave repair, ensuring your food is warm."},
        {id:4, url:"/dishwasher-repair", icon:"/home/icons/service4.png", image:"https://medivo-app.s3.us-east-2.amazonaws.com/images/dishwasher.svg", title:"Dishwashers Repair", desc:"A2Z Appliance Service provides expert Dishwasher repair, ensuring your Dishwasher is cleaning dishes properly."},
        {id:5, url:"/heating-&-air-conditioning-repair", icon:"/home/icons/service5.png", image:"https://medivo-app.s3.us-east-2.amazonaws.com/images/heating.svg", title:"Heating & Air Conditioning", desc:"Our highly professional and certified HVAC technicians are capable of fixing your heating and air conditioning systems."},
        {id:6, url:"/american-&-european-appliances", icon:"/home/icons/service6.png", image:"https://medivo-app.s3.us-east-2.amazonaws.com/images/appliances.svg", title:"All high-end American & European Appliance", desc:"We repair all  American and European high-end appliances including Miele, Bosch, Sub-Zero, Thermador, Viking, Samsung, L-G, and more."},
        {id:7, url:"/garbage-disposal-repair", icon:"/home/icons/service7.png", image:"https://medivo-app.s3.us-east-2.amazonaws.com/images/disposal.svg", title:"Garbage Disposal", desc:"For all your disposal repair/replacement needs, A2Z appliance service is the right choice."},
        {id:8, url:"/cooking-range-repair", icon:"/home/icons/service8.png", image:"https://medivo-app.s3.us-east-2.amazonaws.com/images/electric.svg", title:"Gas/Electric Ranges", desc:"A2Z Appliance Repair is committed in getting the job done, especially once it comes to the repair of cooking ranges, wall ovens and cook tops. You can count on our trained and professional technicians. professional."},
    ]

  return (
    <div className="w-full mx-auto   py-8 sm:py-16 pb-10" id="services"
    style={{background: "linear-gradient(90deg, rgba(230,247,242,1) 0%, rgba(255,255,255,1) 45%, rgba(232,248,243,1) 88%, rgba(255,255,255,1) 100%)"}}>
      <h2 className="text-black text-center py-5  sm:py-10 text-xl md:text-3xl font-bold">
      Fast Appliance Repair Service
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-10/12 mx-auto">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            icon={service.icon}
            image={service.image}
            title={service.title}
            description={service.desc}
            url={service.url}
          />
        ))}
      </div>
    </div>
  );
}

