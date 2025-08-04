"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

const MainBanner: React.FC = () => {
  return (
    <>
      <div className="main-banner-wrap-area">
        <div className="container">
          <div className="row align-items-center justify-content-center">
            <div className="col-lg-6 col-md-12">
              <div className="main-banner-wrap-content">
                <span
                  data-aos="fade-right"
                  data-aos-delay="50"
                  data-aos-duration="500"
                  data-aos-once="true"
                >
                  Creative Digital Agency
                </span>
                <h1
                  data-aos="fade-right"
                  data-aos-delay="70"
                  data-aos-duration="700"
                  data-aos-once="true"
                >
                  Building Brands With Purpose And Passion
                </h1>
                <p
                  data-aos="fade-right"
                  data-aos-delay="580"
                  data-aos-duration="800"
                  data-aos-once="true"
                >
                  Lorem ipsum dolor sit amet consectetur adipiscing elit et
                  fames maecenas amet est scelerisque lectus tortor sit.
                </p>

                <div
                  className="banner-btn"
                  data-aos="fade-right"
                  data-aos-delay="90"
                  data-aos-duration="900"
                  data-aos-once="true"
                >
                  <Link href="/contact" className="default-btn">
                    Get A Quote
                  </Link>
                </div>
              </div>
            </div>

            <div
              className="col-lg-6 col-md-12"
              data-aos="fade-left"
              data-aos-delay="50"
              data-aos-duration="500"
              data-aos-once="true"
            >
              <div className="main-banner-wrap-image">
                <Image
                  src="/images/main-banner/banner-4.png"
                  alt="Teza"
                  width={592}
                  height={762}
                />

                <div className="banner-wrap-shape-1">
                  <Image
                    src="/images/main-banner/shape-1.png"
                    alt="Teza"
                    width={85}
                    height={65}
                    data-aos="fade-down"
                    data-aos-delay="80"
                    data-aos-duration="800"
                    data-aos-once="true"
                  />
                </div>
                <div className="banner-wrap-shape-2">
                  <Image
                    src="/images/main-banner/shape-2.png"
                    alt="Teza"
                    width={172}
                    height={95}
                    data-aos="fade-up"
                    data-aos-delay="90"
                    data-aos-duration="900"
                    data-aos-once="true"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MainBanner;
