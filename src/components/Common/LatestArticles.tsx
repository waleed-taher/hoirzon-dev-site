"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

const LatestArticles: React.FC = () => {
  return (
    <>
      <div className="blog-area">
        <div className="container">
          <div className="section-title">
            <span>Read Our Latest Articles</span>
            <h2>Latest From Our Blog Post For Business Technology </h2>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-4 col-md-6">
              <div className="single-blog-card">
                <div className="blog-image">
                  <Link href="/blog/details">
                    <Image
                      src="/images/blog/blog-1.jpg"
                      alt="image"
                      width={1050}
                      height={750}
                    />
                  </Link>
                </div>
                <div className="blog-content">
                  <span>
                    By <Link href="/blog/author">Admin</Link>
                  </span>
                  <h3>
                    <Link href="/blog/details">
                      How Developers Are Taking The Guesswork Out Of Animation
                    </Link>
                  </h3>
                  <ul className="entry-meta">
                    <li>
                      <i className="ri-calendar-line"></i> October 14, 2022
                    </li>
                    <li>
                      <i className="ri-price-tag-3-line"></i>{" "}
                      <Link href="/blog/tags">Commercial</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="single-blog-card">
                <div className="blog-image">
                  <Link href="/blog/details">
                    <Image
                      src="/images/blog/blog-2.jpg"
                      alt="image"
                      width={1050}
                      height={750}
                    />
                  </Link>
                </div>
                <div className="blog-content">
                  <span>
                    By <Link href="/blog/author">Admin</Link>
                  </span>
                  <h3>
                    <Link href="/blog/details">
                      Tech Designer John Doe Latest Design Of 2022
                    </Link>
                  </h3>
                  <ul className="entry-meta">
                    <li>
                      <i className="ri-calendar-line"></i> October 15, 2022
                    </li>
                    <li>
                      <i className="ri-price-tag-3-line"></i>{" "}
                      <Link href="/blog/tags">Agency</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="single-blog-card">
                <div className="blog-image">
                  <Link href="/blog/details">
                    <Image
                      src="/images/blog/blog-3.jpg"
                      alt="image"
                      width={1050}
                      height={750}
                    />
                  </Link>
                </div>
                <div className="blog-content">
                  <span>
                    By <Link href="/blog/author">Admin</Link>
                  </span>
                  <h3>
                    <Link href="/blog/details">
                      Listen To The Entire Library Of Design Better Books
                    </Link>
                  </h3>
                  <ul className="entry-meta">
                    <li>
                      <i className="ri-calendar-line"></i> October 16, 2022
                    </li>
                    <li>
                      <i className="ri-price-tag-3-line"></i>{" "}
                      <Link href="/blog/tags">Business</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="view-more-btn">
            <Link href="/blog" className="default-btn">
              View More
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default LatestArticles;
