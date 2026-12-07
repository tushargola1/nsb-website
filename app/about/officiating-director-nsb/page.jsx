import Breadcrump from "@/component/common/breadcrump/Breadcrump";
import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <>
      <Breadcrump
        currentPage="Director, NTPC School of Business"
        parentPage="About"
      />
      <section className="rs-team-details-details-area rs-team-details section-space">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-xl-12">
              <div className="rs-team-details-wrapper">
                {/* Left sidebar: photo + name */}
                <div className="rs-team-details-thumb-wrapper">
                  <div className="rs-team-details-author-thumb">
                    <Image
                      src="/assets/images/faculty/abhinav.png"
                      alt=""
                      width={200}
                      height={300}
                      style={{
                        width: "100%",
                        height: " 100%",
                        objectFit: "contain",
                      }}
                      priority
                    />
                  </div>
                  <div className="rs-team-details-author-info text-center">
                    <h5 className="rs-team-details-author-name">
                      Dr. Abhinav Jindal
                    </h5>
                    <span className="rs-team-details-author-desig">
                      Officiating Director, NTPC School Of Business
                    </span>
                  </div>
                </div>

                {/* Right content */}
                <div className="rs-team-details-content-wrapper">
                  <h3 className="rs-team-details-title">
                    Officiating Director, NTPC School of Business
                  </h3>
                  <p className="">
                    Dr. Abhinav Jindal is a leading economist with a Ph.D. in
                    Economics from IIM Indore, over 22+ years energy/power
                    industry experience and 50+ top-tier international
                    publications including peer reviewed Journal Articles, Case
                    studies, Book chapters and Reports in energy, economics,
                    finance, environment and policy domain. He has written over
                    50+ OPEDs/Policy briefs which have featured in various
                    popular media outlets in India and globally. His research
                    focuses on Transition Finance, Coal Plants, Climate
                    Risks-Transition and Physical risks, State Owned Enterprises
                    (SoEs), Energy transition, Carbon Markets, Power Markets and
                    Scaling Emerging Renewable Energy Technologies.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
