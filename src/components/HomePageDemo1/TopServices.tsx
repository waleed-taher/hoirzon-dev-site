"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

const TopServices: React.FC = () => {
  return (
    <>
      <div
        className="features-area pt-100 pb-75"
        style={{
          backgroundImage: `url(/images/features/features-bg.jpg)`,
        }}
      >
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-4 col-md-6 col-sm-6">
              <div className="single-features-card">
                <div className="number">01</div>
                <h3>
                  <Link href="/services/details">Product Engineering</Link>
                </h3>
                <ul className="features-list">
                  <li>
                    <Link href="/services/details">Product Development</Link>
                  </li>
                  <li>
                    <Link href="/services/details">Product Consultation</Link>
                  </li>
                  <li>
                    <Link href="/services/details">Architechture Design</Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 col-sm-6">
              <div className="single-features-card">
                <div className="number">02</div>
                <h3>
                  <Link href="/services/details">UI/UX Design Strategy</Link>
                </h3>
                <ul className="features-list">
                  <li>
                    <Link href="/services/details">Brand Development</Link>
                  </li>
                  <li>
                    <Link href="/services/details">Technology Prototyping</Link>
                  </li>
                  <li>
                    <Link href="/services/details">Brand Integration</Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 col-sm-6">
              <div className="single-features-card">
                <div className="number">03</div>
                <h3>
                  <Link href="/services/details">Big Data & Analytics</Link>
                </h3>
                <ul className="features-list">
                  <li>
                    <Link href="/services/details">ETL/Data Management</Link>
                  </li>
                  <li>
                    <Link href="/services/details">Analytical Development</Link>
                  </li>
                  <li>
                    <Link href="/services/details">Stream Processing</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="features-shape-1">
          <Image
            src="/images/features/shape-1.png"
            alt="image"
            width={85}
            height={65}
          />
        </div>
      </div>
    </>
  );
};

export default TopServices;
