"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

interface Props {
  title: string;
  homeText: string;
  homeUrl: string;
}

const PageBanner: React.FC<Props> = ({ title, homeText, homeUrl }) => {
  return (
    <>
      <div className="page-banner-area">
        <div className="container">
          <div className="row align-items-center justify-content-center">
            <div className="col-lg-6 col-md-6">
              <div
                className="page-banner-content"
                data-aos="fade-right"
                data-aos-delay="50"
                data-aos-duration="500"
                data-aos-once="true"
              >
                <h2>{title}</h2>

                <ul>
                  <li>
                    <Link href={homeUrl}>{homeText}</Link>
                  </li>
                  <li>{title}</li>
                </ul>
              </div>
            </div>

            <div className="col-lg-6 col-md-6">
              <div className="page-banner-image">
                <Image
                  src="/images/page-banner-image.png"
                  alt="Teza"
                  width={285}
                  height={300}
                  data-aos="fade-left"
                  data-aos-delay="50"
                  data-aos-duration="500"
                  data-aos-once="true"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PageBanner;
