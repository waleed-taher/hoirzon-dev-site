"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Link from "next/link";
import Image from "next/image";

const MainBanner: React.FC = () => {
  return (
    <>
      <div className="main-banner-area">
        <div className="container-fluid">
          <div className="row align-items-center justify-content-center">
            <div
              className="col-lg-5 col-md-12"
              data-aos="fade-right"
              data-aos-delay="50"
              data-aos-duration="500"
              data-aos-once="true"
            >
              <div className="main-banner-content">
                <span>Creative Digital Agency</span>
                <h1>Create Your Experience With Us</h1>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipiscing elit et
                  fames maecenas amet est scelerisque lectus tortor sit.
                </p>
                <div className="banner-btn">
                  <Link href="/contact" className="default-btn">
                    Get A Quote
                  </Link>
                </div>
              </div>
            </div>

            <div
              className="col-lg-7 col-md-12"
              data-aos="fade-left"
              data-aos-delay="50"
              data-aos-duration="500"
              data-aos-once="true"
            >
              <Swiper
                spaceBetween={20}
                slidesPerView={1}
                loop={true}
                autoplay={{
                  delay: 6000,
                  disableOnInteraction: true,
                  pauseOnMouseEnter: true,
                }}
                modules={[Autoplay]}
                className="mySwiper main-banner-image-slides"
              >
                <SwiperSlide>
                  <div className="slides-image-item">
                    <Image
                      src="/images/main-banner/banner-1.jpg"
                      alt="Banner Img 1"
                      width={1350}
                      height={1050}
                    />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="slides-image-item">
                    <Image
                      src="/images/main-banner/banner-2.jpg"
                      alt="Banner Img 2"
                      width={1350}
                      height={1050}
                    />
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="slides-image-item">
                    <Image
                      src="/images/main-banner/banner-3.jpg"
                      alt="Banner Img 3"
                      width={1350}
                      height={1050}
                    />
                  </div>
                </SwiperSlide>
              </Swiper>
            </div>
          </div>
        </div>

        <div className="main-banner-shape-1">
          <Image
            src="/images/main-banner/shape-1.png"
            alt="Shape 1"
            width={85}
            height={65}
          />
        </div>
        <div className="main-banner-shape-2">
          <Image
            src="/images/main-banner/shape-2.png"
            alt="Shape 2"
            width={172}
            height={95}
          />
        </div>
        <div className="main-banner-bg-text">Teza</div>
      </div>
    </>
  );
};

export default MainBanner;
