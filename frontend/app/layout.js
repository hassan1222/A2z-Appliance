import "./globals.css";
import Header from "@/layout/Header";
import Footer from "@/layout/Footer";
import AssetLoader from "@/components/common/AssetLoader";

export const metadata = {
  title:
    "Appliance & HVAC Repair in Northern VA, MD, DC | A2Z Appliance Service",
  description:
    "A2Z Appliance Service provides fast same-day repair for refrigerators, washers, dryers, HVAC & more across Northern VA, MD, and DC. Call now!",
  keywords:
    "Appliance repair, Appliance repair near me, HVAC repair, Same-day appliance repair, Appliance repair Northern Virginia, Appliance repair Maryland, Appliance repair Washington DC, High-end appliance repair, Sub-Zero repair, Thermador repair, Bosch appliance repair, Miele appliance repair, Senior & military discounts, Appliance repair Northern Virginia, Appliance repair Maryland, Appliance repair Washington DC, HVAC repair [Northern Virginia / MD / DC], Best appliance repair near me, Sub-Zero refrigerator repair, Bosch appliance repair, Miele repair service, LG appliance repair, Samsung appliance repair",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="p:domain_verify" content="94724bc399361b37b842dbd0ddee6e72"/>
      </head>
      <body>
        <AssetLoader>
          <Header />
          <div className="relative z-10">{children}</div>
          <Footer />
        </AssetLoader>
      </body>
    </html>
  );
}
