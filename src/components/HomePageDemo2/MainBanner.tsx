"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

const MainBanner: React.FC = () => {
  return (
    <>
      <div
        className="main-hero-area"
        style={{ backgroundImage: `url("/images/main-hero/main-hero-bg.jpg")` }}
      >
        <div className="container-fluid">
          <div className="main-hero-content">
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
              Creative Idea & Brand Solutions
            </h1>
            <p
              data-aos="fade-right"
              data-aos-delay="80"
              data-aos-duration="800"
              data-aos-once="true"
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim
              ad minim veniam.
            </p>

            <ul
              className="hero-btn"
              data-aos="fade-right"
              data-aos-delay="90"
              data-aos-duration="900"
              data-aos-once="true"
            >
              <li>
                <Link href="/contact" className="default-btn">
                  Get A Quote
                </Link>
              </li>
              <li>
                <Link href="/about" className="optional-btn">
                  Learn More
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="main-hero-shape-1">
          <Image
            src="/images/main-hero/shape-1.png"
            alt="Teza"
            width={85}
            height={65}
          />
        </div>
        <div className="main-hero-shape-2">
          <Image
            src="/images/main-hero/shape-2.png"
            alt="Teza"
            width={172}
            height={95}
          />
        </div>
      </div>
    </>
  );
};

export default MainBanner;
