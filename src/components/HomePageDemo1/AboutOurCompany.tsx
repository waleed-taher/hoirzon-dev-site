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
            <div
              className="col-lg-6 col-md-12"
              data-aos="fade-right"
              data-aos-delay="50"
              data-aos-duration="500"
              data-aos-once="true"
            >
              <div className="about-image">
                <Image
                  src="/images/about/about-1.png"
                  alt="Teza"
                  width={635}
                  height={560}
                />

                <div className="about-shape-1">
                  <Image
                    src="/images/about/shape-1.png"
                    alt="Teza"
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
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                  accusantium doloremque laudantium, totam rem aperiam, eaque
                  ipsa quae ab illo inventore veritatis et quasi architecto
                  beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem
                  quia voluptas sit aspernatur aut odit aut fugit, sed quia
                  consequuntur magni dolores eos qui ratione voluptatem sequi
                  nesciunt.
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

        <div className="about-shape-2">
          <Image
            src="/images/about/shape-2.png"
            alt="Teza"
            width={105}
            height={275}
          />
        </div>
      </div>
    </>
  );
};

export default AboutOurCompany;
