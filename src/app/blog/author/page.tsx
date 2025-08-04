import React from "react";
import NavbarStyle2 from "@/components/Layouts/Navbar/NavbarStyle2";
import PageBanner from "@/components/Common/PageBanner";
import AuthorBlogPost from "@/components/Blog/AuthorBlogPost";
import Footer from "@/components/Layouts/Footer/Footer";

const Page = () => {
  return (
    <>
      <NavbarStyle2 />

      <PageBanner title="Author" homeText="Home" homeUrl="/" />

      <AuthorBlogPost />

      <Footer />
    </>
  );
};

export default Page;
