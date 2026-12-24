"use client";
import TeamCard2 from "@/component/Cards/TeamCard2";
import Breadcrump from "@/component/common/breadcrump/Breadcrump";
import LogoCarousel from "@/component/common/logoCarousel/LogoCarousel";
import PlacementStats from "@/component/common/placement/PlacementStats";
import Placement from "@/component/home/Placement";
import { StudentPlacementTeam } from "@/data/StudentPlacementTeam";
import Image from "next/image";
import React from "react";

const page = () => {
  const recruiters = Array.from({ length: 11 }, (_, index) => {
    let id = index + 109; // Start from 109

    // Skip 115
    if (id >= 115) id += 1;

    let extension = "webp";

    // PNG images
    if ([116, 120, 121].includes(id)) {
      extension = "png";
    }

    return {
      id,
      image: `/assets/images/placement-process/${id}.${extension}`,
    };
  });
  return (
    <div>
      <Breadcrump
        currentPage="Placement Process"
        parentPage={"Corporate Relations"}
      />
      <div className="container mt-50 mb-50">
        <div
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: "6/2",
          }}
        >
          <Image
            src="/assets/images/placement-process/102.webp"
            alt="NSB Logo"
            fill
            priority
            style={{ objectFit: "cover" }}
            sizes="(max-width: 768px) 100vw, (max-width: 992px) 80vw, 40vw"
          />
        </div>
        <div className="rs-postbox-text mt-40">
          <p className="mb-10">
           The School is at best an enabler of placements. It therefore assists placement processes that enable a student – recruiter fit. All students of the School have been placed successfully over the years in a large number of domestic and international energy / power domain entities. 
          </p>
        </div>


        <div>
        

          <div>
            <h3 className="mb-20 mt-40">
              Placement AY <span className="blue-color">2025-26</span>
            </h3>
                  <Placement />
            
            {/* <PlacementStats /> */}
          </div>
          <div>
            <h2 className="section-title has-theme-blue mb-20 ps-0 mt-30">
              <span className="blue-color">Key</span> Recruiters
            </h2>
            <LogoCarousel data={recruiters} />
          </div>
         
        </div>
      </div>
    </div>
  );
};

export default page;
