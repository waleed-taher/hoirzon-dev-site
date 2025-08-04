"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

const CaseStudyCard: React.FC = () => {
  return (
    <>
      <div className="case-study-area-without-color pt-100 pb-100">
        <div className="container">
          <div className="section-title">
            <span>Case Study</span>
            <h2>Grow And Experience Endless Possibilites To Your Business</h2>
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

            <div className="col-lg-6 col-md-6">
              <div className="single-case-study-card">
                <Link href="/case-study/details">
                  <Image
                    src="/images/case-study/case-study-3.jpg"
                    alt="Teza"
                    width={1050}
                    height={780}
                  />
                </Link>

                <div className="case-study-content">
                  <h3>
                    <Link href="/case-study/details">Movie Recommendation</Link>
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
                    src="/images/case-study/case-study-4.jpg"
                    alt="Teza"
                    width={1050}
                    height={780}
                  />
                </Link>

                <div className="case-study-content">
                  <h3>
                    <Link href="/case-study/details">Data Analysis</Link>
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
                    src="/images/case-study/case-study-5.jpg"
                    alt="Teza"
                    width={1050}
                    height={780}
                  />
                </Link>

                <div className="case-study-content">
                  <h3>
                    <Link href="/case-study/details">Benefits Research</Link>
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
                    src="/images/case-study/case-study-6.jpg"
                    alt="Teza"
                    width={1050}
                    height={780}
                  />
                </Link>

                <div className="case-study-content">
                  <h3>
                    <Link href="/case-study/details">Detection Project</Link>
                  </h3>
                  <Link href="/case-study/details" className="case-btn">
                    <i className="ri-arrow-right-line"></i>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="pagination-area">
            <a href="#" className="prev page-numbers">
              <i className="ri-arrow-left-s-line"></i>
            </a>
            <span className="page-numbers current" aria-current="page">
              1
            </span>
            <a href="#" className="page-numbers">
              2
            </a>
            <a href="#" className="page-numbers">
              3
            </a>
            <a href="#" className="next page-numbers">
              <i className="ri-arrow-right-s-line"></i>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default CaseStudyCard;
