import React from "react";
import NavbarStyle2 from "@/components/Layouts/Navbar/NavbarStyle2";
import PageBanner from "@/components/Common/PageBanner";
import ServiceDetailsContent from "@/components/Services/ServiceDetailsContent";
import Cta from "@/components/Common/Cta";
import Footer from "@/components/Layouts/Footer/Footer";

export default function Page() {
  return (
    <>
      <NavbarStyle2 />

      <PageBanner title="Service Details" homeText="Home" homeUrl="/" />

      <ServiceDetailsContent />

      <Cta />

      <Footer />
    </>
  );
}
