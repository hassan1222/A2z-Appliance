
import "./globals.css";
import Header from "@/layout/Header";
import Footer from "@/layout/Footer";
import AssetLoader from "@/components/common/AssetLoader";


export const metadata = {
  title: "Appliance & HVAC Repair in Northern VA, MD, DC | A2Z Appliance Service",
  description: "A2Z Appliance Service provides fast same-day repair for refrigerators, washers, dryers, HVAC & more across Northern VA, MD, and DC. Call now!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
      {/* <AssetLoader> */}
        <Header/>
        <div className="relative z-10">
        {children}
        </div>
        <Footer/>
        {/* </AssetLoader> */}
      </body>
    </html>
  );
}
