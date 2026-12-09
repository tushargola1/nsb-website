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
                  {/* <p className="">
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
                  </p> */}
                  <p
                className="rs-quote-desc position-relative mb-0 pb-10"
                style={{ fontSize: "16px" }}
              >
                "Dr. Abhinav Jindal is an accomplished energy economist,
                academic, and thought leader with over two decades of experience
                in the Indian power sector.
              </p>

              <p
                className="rs-quote-desc position-relative mb-3"
                style={{ fontSize: "16px" }}
              >
                He holds a PhD in Economics from the Indian Institute of
                Management Indore and possesses extensive expertise spanning the
                financial, commercial, techno-economic, and regulatory
                dimensions of the power sector. His international academic
                engagements include serving as an Honorary Affiliate with the
                University of Oxford’s India Transition Finance Programme (ITFP)
                and an Honorary Editorial Board Member of The Electricity
                Journal.
              </p>

              <p
                className="rs-quote-desc position-relative mb-3"
                style={{ fontSize: "16px" }}
              >
                He has 50+ top-tier international publications including peer
                reviewed Journal Articles, Case studies, Book chapters and
                Reports in energy, economics, finance, environment and policy
                domain. He has written over 50+ OPEDs/Policy briefs which have
                featured in various popular media outlets in India and globally.
              </p>
              <p
                className="rs-quote-desc position-relative mb-3"
                style={{ fontSize: "16px" }}
              >
                His research focuses on Transition Finance, Coal Plants, Climate
                Risks-Transition and Physical risks, State Owned Enterprises
                (SoEs), Energy transition, Carbon Markets, Power Markets and
                Scaling Emerging Renewable Energy Technologies.
              </p>
              <p
                className="rs-quote-desc position-relative mb-3"
                style={{ fontSize: "16px" }}
              >
                As an active contributor to national and international policy
                discourse, he brings evidence-based perspectives to contemporary
                energy challenges through his writings in prominent platforms
                such as the World Economic Forum, Phenomenal World, Foreign
                Policy, Financial Express, The Economic Times, and IEEFA.”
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
