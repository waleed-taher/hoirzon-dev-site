"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

const AboutOurCompany: React.FC = () => {
  return (
    <>
      <div className="about-area ptb-100">
        <div className="container">
          <div className="row align-items-center justify-content-center">
            <div className="col-lg-6 col-md-12">
              <div className="about-image-wrap">
                <Image
                  src="/images/about/about-2.jpg"
                  width={585}
                  height={600}
                  alt="About Image"
                  data-aos="fade-down"
                  data-aos-delay="50"
                  data-aos-duration="500"
                  data-aos-once="true"
                />
                <Image
                  src="/images/about/about-3.jpg"
                  alt="About Image"
                  width={350}
                  height={300}
                  data-aos="fade-up"
                  data-aos-delay="50"
                  data-aos-duration="500"
                  data-aos-once="true"
                />
                <div className="about-shape-3">
                  <Image
                    src="/images/about/shape-1.png"
                    alt="Shape"
                    width={95}
                    height={65}
                  />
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
              <div className="about-content">
                <span>About Our Company</span>
                <h3>
                  Best Award Winning Creative Agency Shape Of Perfect Solution
                </h3>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipiscing elit et
                  fames maecenas amet est scelerisque lectus tortor sit lorem
                  ipsum dolor sit amet consectetur adipiscing elit et fames
                  maecenas amet est scelerisque lectus tortor sit.
                </p>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipiscing elit et
                  fames maecenas amet est scelerisque lectus tortor sit lorem
                  ipsum dolor lorem ipsum dolor sit amet consectetur adipiscing
                  elit et fames maecenas amet est scelerisque lectus tortor sit
                  lorem ipsum dolor lorem ipsum dolor sit amet consectetur
                  adipiscing elit et fames maecenas amet est.
                </p>

                <div className="about-btn">
                  <Link href="/about" className="default-btn">
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutOurCompany;
