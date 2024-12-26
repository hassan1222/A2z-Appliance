import React from 'react'
import ServiceCard from '../common/ServiceCard'

export default function Services() {
    const services = [
        {id:1, icon:"/home/frizer.png", image:"/home/frizer.png", title:"Refrigerator Repairing", desc:"A2Z Appliance Service provides expert refrigerator repair, ensuring efficient service by trained technicians to keep your food fresh."},
        {id:2, icon:"/home/washer.png", image:"/home/washer.png", title:"Washer & Dryer Repairing", desc:"A2Z Appliance Service offers expert washer and dryer repair, ensuring efficient service by trained technicians to keep everything running smoothly."},
        {id:3, icon:"/home/washer.png", image:"/home/oven.png", title:"Microwave Repairing", desc:"A2Z Appliance Service specializes in microwave repair, ensuring your food is warm."},
        {id:4, icon:"/home/washer.png", image:"/home/dishwasher.png", title:"Dishwashers Repair", desc:"A2Z Appliance Service provides expert Dishwasher repair, ensuring your Dishwasher is cleaning dishes properly."},
        {id:5, icon:"/home/washer.png", image:"/home/heating.png", title:"Washer & Dryer Repairing", desc:"Our highly professional and certified HVAC technicians are capable of fixing your heating and air conditioning systems."},
        {id:6, icon:"/home/washer.png", image:"/home/appliances.png", title:"All high-end American & European Appliance", desc:"We repair all  American and European high-end appliances including Miele, Bosch, Sub-Zero, Thermador, Viking, Samsung, L-G, and more."},
        {id:7, icon:"/home/washer.png", image:"/home/disposal.png", title:"Garbage Disposal", desc:"For all your disposal repair/replacement needs, A2Z appliance service is the right choice."},
        {id:8, icon:"/home/washer.png", image:"/home/electric.png", title:"Gas/Electric Ranges", desc:"A2Z Appliance Repair is committed in getting the job done, especially once it comes to the repair of cooking ranges, wall ovens and cook tops. You can count on our trained and professional technicians. professional."},
    ]

  return (
    <div className="w-full mx-auto bg-[#e6f7f2] pb-10">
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
          />
        ))}
      </div>
    </div>
  );
}

// export default function Services() {
//     services = [
//         {icon:"/services/1.png", title:"Refrigerator Repairing", desc:"A2Z Appliance Service provides expert refrigerator repair, ensuring efficient service by trained technicians to keep your food fresh."},
//         {icon:"/services/1.png", title:"Washer & Dryer Repairing", desc:"A2Z Appliance Service offers expert washer and dryer repair, ensuring efficient service by trained technicians to keep everything running smoothly."},
//     ]

//   return (
//     <div className="bg-[#e6f7f2] ">
//         <h2 className="text-primary text-black text-center py-5 sm:py-10 text-xl md:text-3xl font-bold">
//         Fast Appliance Repair Service
//       </h2>
//       <div className='flex flex-wrap justify-between'>
        
//       </div>
//     </div>
//   )
// }
