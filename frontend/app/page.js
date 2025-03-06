"use client";

import HeroSec from "@/components/common/HeroSec";
import AboutUs from "@/components/home/AboutUs";
import BlogSection from "@/components/home/BlogsSection";
import ContactForm from "@/components/home/ContactUs";
import Feedback from "@/components/home/Feedback";
import Marquees from "@/components/home/Marquee";
import Services from "@/components/home/Services";
import Reviews from "@/components/home/Reviews";
import useIsMobile from "./utils/hooks/useIsMobile";
export default function Home() {
  const isMobile = useIsMobile();
  const reviews = [
    {
      id: 1,
      description:
        "They were extremely prompt in replying to the request and very polite. The technician who came was on time, courteous and efficient. He quickly gave a diagnosis (motor dead) and a quote to fix the problem if we did not replace the dryer. We did replace the dryer but we only because of the age of the machine.",
      name: "Kathlee F.",
      location: "Silver Spring, MD",
      rating: 5.0,
      date: "3/9/2010",
    },
    {
      id: 2,
      description:
        "The company showed up as scheduled, got the symptoms of the problem and quickly diagnosed the problem. He told me up front how much it would cost to fix the problem, depending on what was wrong. He was very professional and showed me what was going on as he was diagnosing the problem. After he finished, he cleaned up the area and was on his way.",
      name: "Andrew O.",
      location: "Woodbridge, VA",
      rating: 5.0,
      date: "2/4/2010",
    },
    {
      id: 3,
      description:
        "Very professional. Delivered proper diagnostic in less than 10 minutes with my washing machine. (The previous repairman from a large repair company in Virginia that I had picked out off the yellow pages was there 1 hour and misdiagnosed the problem). A2Z did a great job and I know where to go in the future.",
      name: "Eliane A.",
      location: "Springfield, VA",
      rating: 5.0,
      date: "12/29/2009",
    },
    {
      id: 4,
      description:
        "Technician was prompt, courteous, and knowledgeable. Dispatcher gave a 1-hour window for arrival so I didn't have to wait all day and I got same day service. My washing machine is working fine now. I am a satisfied customer.",
      name: "Lin D.",
      location: "Washington, DC",
      rating: 5.0,
      date: "5/3/2009",
    },
    {
      id: 5,
      description:
        "They were very prompt; kept me advised of what they were doing. Diagnosed the problem with my dishwasher immediately; had the part on their truck and were done in an hour.",
      name: "Linda S.",
      location: "Annandale, VA",
      rating: 5.0,
      date: "4/24/2009",
    },
  ];

  return (
    <div>
      <HeroSec
        imageUrl={isMobile ? "/home/home-sm-2.webp" : "/home/Hero.webp"}
        title="Same Day Appliance Repair with Warranty"
        subtitle="Appliance repair"
      />
      <AboutUs />
      <Services />
      <Marquees />
      <ContactForm />
      <Reviews reviews={reviews} />
      <BlogSection allblogs={false} />
      <Feedback />
    </div>
  );
}
