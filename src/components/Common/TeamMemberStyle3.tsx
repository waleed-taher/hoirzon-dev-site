"use client";

import React from "react";
import Image from "next/image";

const TeamMemberStyle3: React.FC = () => {
  return (
    <>
      <div className="team-area-with-color ptb-100">
        <div className="container">
          <div className="section-title">
            <span>Our Expert Team</span>
            <h2>Talented Member Ready To Start Our Project</h2>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-4 col-md-6">
              <div className="single-team-card">
                <div className="team-image">
                  <Image
                    src="/images/team/team-1.jpg"
                    alt="Teza"
                    width={580}
                    height={750}
                  />

                  <ul className="social">
                    <li>
                      <a
                        href="https://www.facebook.com/EnvyTheme"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <i className="ri-facebook-fill"></i>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://twitter.com/?lang=en"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <i className="ri-twitter-fill"></i>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.instagram.com/"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <i className="ri-instagram-line"></i>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.linkedin.com/signup"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <i className="ri-linkedin-line"></i>
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="team-content">
                  <h3>Thomas Adison</h3>
                  <span>CEO & Founder</span>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="single-team-card">
                <div className="team-image">
                  <Image
                    src="/images/team/team-2.jpg"
                    alt="Teza"
                    width={580}
                    height={750}
                  />

                  <ul className="social">
                    <li>
                      <a
                        href="https://www.facebook.com/EnvyTheme"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <i className="ri-facebook-fill"></i>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://twitter.com/?lang=en"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <i className="ri-twitter-fill"></i>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.instagram.com/"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <i className="ri-instagram-line"></i>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.linkedin.com/signup"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <i className="ri-linkedin-line"></i>
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="team-content">
                  <h3>Jeclin Firnandos</h3>
                  <span>Manager</span>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="single-team-card">
                <div className="team-image">
                  <Image
                    src="/images/team/team-3.jpg"
                    alt="Teza"
                    width={580}
                    height={750}
                  />

                  <ul className="social">
                    <li>
                      <a
                        href="https://www.facebook.com/EnvyTheme"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <i className="ri-facebook-fill"></i>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://twitter.com/?lang=en"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <i className="ri-twitter-fill"></i>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.instagram.com/"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <i className="ri-instagram-line"></i>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.linkedin.com/signup"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <i className="ri-linkedin-line"></i>
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="team-content">
                  <h3>Albas Madris</h3>
                  <span>Marketing Director</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TeamMemberStyle3;
