"use client";

import { useState } from "react";
import Breadcrump from "@/component/common/breadcrump/Breadcrump";
import DownloadCard from "@/component/Cards/DownloadCard";

const Career = () => {
  const [isCounsellorOpen, setIsCounsellorOpen] = useState(true);
  const [isDirectorOpen, setIsDirectorOpen] = useState(false);

  const counsellorOpportunities = [
    {
      id: 1,
      name: "Advertisement",
      url: "/assets/files/career/JD-for-Admission-Councellor.pdf",
    },
    {
      id: 2,
      name: "Application Form",
      url: "/assets/files/career/Application-Form-for-Admission-Councellor.pdf",
    },
    {
      id: 3,
      name: "Application Link",
      url: "https://forms.gle/7kZVD9pAxVeezWUp6",
    },
  ];

  const directorOpportunities = [
    {
      id: 1,
      name: "Advertisement",
      url: "/assets/files/Newspaper-Adv.pdf",
    },
    {
      id: 2,
      name: "Application Form",
      url: "/assets/files/Application_Form_for_Director_NSB.pdf",
    },
    {
      id: 3,
      name: "Qualifying Requirements",
      url: "/assets/files/NSB_Director_QR.pdf",
    },
  ];

  return (
    <div>
      <Breadcrump currentPage="Careers" parentPage="Careers" />

      <section className="career-section py-5">
        <div className="container">
          <div className="section-space-top">
            <div className="section-title-wrapper">
              <div className="rs-about-wrapper margin-15">
                <h2 className="accordion-header fs-2 mb-4">Archives</h2>
                {/* Admission Counsellors Accordion */}
                <div className="accordion mb-4" id="counsellorAccordion">
                  <div className="accordion-item">
                    <h2 className="accordion-header">
                      <button
                        className={`accordion-button ${
                          isCounsellorOpen ? "" : "collapsed"
                        }`}
                        type="button"
                        onClick={() => setIsCounsellorOpen((prev) => !prev)}
                        aria-expanded={isCounsellorOpen}
                        aria-controls="counsellorContent"
                      >
                        Advertisement for the post of Admission Counsellors
                        (Last date to apply: 16-12 2026)
                      </button>
                    </h2>

                    <div
                      id="counsellorContent"
                      className={`accordion-collapse collapse ${
                        isCounsellorOpen ? "show" : ""
                      }`}
                    >
                      <div className="accordion-body">
                        <div className="row g-4 align-items-center justify-content-center">
                          {counsellorOpportunities.map((item) => (
                            <div
                              className="col-xl-6 col-lg-6 col-md-6 col-12"
                              key={item.id}
                            >
                              <DownloadCard
                                item={item}
                                enablePdfModal={true}
                                buttonLabel={item.id === 3 ? "Link" : undefined}
                                openDirectly={item.id === 3}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Director NSB Accordion */}
                <div className="accordion" id="directorAccordion">
                  <div className="accordion-item">
                    <h2 className="accordion-header">
                      <button
                        className={`accordion-button ${
                          isDirectorOpen ? "" : "collapsed"
                        }`}
                        type="button"
                        onClick={() => setIsDirectorOpen((prev) => !prev)}
                        aria-expanded={isDirectorOpen}
                        aria-controls="directorContent"
                      >
                        Advertisement for the post of Director, NSB (Last date
                        to apply: 20-11-2026)
                      </button>
                    </h2>

                    <div
                      id="directorContent"
                      className={`accordion-collapse collapse ${
                        isDirectorOpen ? "show" : ""
                      }`}
                    >
                      <div className="accordion-body">
                        <div className="row g-4 align-items-center justify-content-center">
                          {directorOpportunities.map((item) => (
                            <div
                              className="col-xl-6 col-lg-6 col-md-6 col-12"
                              key={item.id}
                            >
                              <DownloadCard item={item} enablePdfModal={true} />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <style jsx>{`
          .career-section {
            background: linear-gradient(135deg, #f8fbff, #eef5ff);
            position: relative;
            overflow: hidden;
          }

          .career-section:before {
            content: "";
            position: absolute;
            width: 300px;
            height: 300px;
            border-radius: 50%;
            background: rgba(13, 110, 253, 0.06);
            top: -100px;
            left: -80px;
            pointer-events: none;
          }

          .stat-card {
            position: relative;
            overflow: hidden;
            background: #fff;
            border-radius: 24px;
            padding: 20px 25px;
            text-align: center;
            transition: 0.45s ease;
            box-shadow:
              0 8px 25px rgba(0, 0, 0, 0.05),
              0 20px 45px rgba(0, 0, 0, 0.08);
            border: 1px solid rgba(0, 0, 0, 0.05);
          }

          .stat-card:hover {
            transform: translateY(-12px);
            box-shadow:
              0 20px 40px rgba(0, 0, 0, 0.08),
              0 35px 70px rgba(0, 0, 0, 0.12);
          }

          .stat-card::before {
            content: "";
            position: absolute;
            top: -70px;
            right: -70px;
            width: 160px;
            height: 160px;
            border-radius: 50%;
            background: rgba(13, 110, 253, 0.06);
            transition: 0.4s;
          }

          .stat-card:hover::before {
            transform: scale(1.2);
          }

          .stat-card::after {
            content: "";
            position: absolute;
            left: 0;
            bottom: 0;
            width: 100%;
            height: 5px;
            background: linear-gradient(
              90deg,
              transparent,
              #ffca08,
              transparent
            );
            transform: scaleX(0);
            transition: 0.4s;
          }

          .stat-card:hover::after {
            transform: scaleX(1);
          }

          @media (max-width: 768px) {
            .stat-card {
              padding: 35px 20px;
            }
          }

          /* Accordion Header */
          .accordion-header .accordion-button {
            background-color: #f5f8fc;
            color: #1670c5;
            font-size: 18px;
            font-weight: 600;
            padding: 18px 22px;
            border: none;
            box-shadow: none;
            transition: all 0.3s ease;
          }

          /* When Accordion is Open */
          .accordion-header .accordion-button:not(.collapsed) {
            background-color: #eaf3fc;
            color: #1670c5;
            box-shadow: none;
          }

          /* Hover Effect */
          .accordion-header .accordion-button:hover {
            background-color: #eaf3fc;
            color: #0b5da8;
          }

          /* Focus */
          .accordion-header .accordion-button:focus {
            box-shadow: none;
            outline: none;
          }

          /* Mobile Responsive */
          @media (max-width: 767px) {
            .accordion-header .accordion-button {
              font-size: 16px;
              padding: 15px;
            }
          }
        `}</style>
      </section>
    </div>
  );
};

export default Career;
