"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

const CaseStudy: React.FC = () => {
  return (
    <>
      <div className="case-study-area pt-100 pb-75">
        <div className="container">
          <div className="section-title-wrap">
            <div className="row align-items-center">
              <div className="col-lg-7 col-md-12">
                <span>Case Study</span>
                <h2>
                  Grow And Experience Endless Possibilites To Your Business
                </h2>
              </div>
              <div className="col-lg-5 col-md-12 text-end">
                <Link href="/case-study" className="default-btn">
                  View More
                </Link>
              </div>
            </div>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-6 col-md-6">
              <div className="single-case-study-card">
                <Link href="/case-study/details">
                  <Image
                    src="/images/case-study/case-study-1.jpg"
                    alt="Teza"
                    width={1050}
                    height={780}
                  />
                </Link>
                <div className="case-study-content">
                  <h3>
                    <Link href="/case-study/details">Product Engineering</Link>
                  </h3>
                  <Link href="/case-study/details" className="case-btn">
                    <i className="ri-arrow-right-line"></i>
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-lg-6 col-md-6">
              <div className="single-case-study-card">
                <Link href="/case-study/details">
                  <Image
                    src="/images/case-study/case-study-2.jpg"
                    alt="Teza"
                    width={1050}
                    height={780}
                  />
                </Link>
                <div className="case-study-content">
                  <h3>
                    <Link href="/case-study/details">
                      Customer Segmentation
                    </Link>
                  </h3>
                  <Link href="/case-study/details" className="case-btn">
                    <i className="ri-arrow-right-line"></i>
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

export default CaseStudy;
