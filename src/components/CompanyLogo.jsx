import React from "react";
import slack from "../assets/slack.png";
import amazon from "../assets/amazon.png";
import woocommerce from "../assets/woocommerce.png";
import sitepoint from "../assets/sitepoint.png";
import "../App.css";

const CompanyLogo = () => {
  const logos = [slack, amazon, woocommerce, sitepoint];
  return (
    <div  className="container w-full overflow-hidden mx-auto py-20 gap-8 flex sm:flex-row flex-col sm:items-center items-start">
      <div className="w-[300px] shrink-0 text-gray-600 border-l-4 border-green-500 bg-white py-2 px-6 z-10 sm:text-basesize text-xl font-semibold text-left">
        Product partner at
        <br />
        Hubspot & segment{" "}
      </div>
      <div className="flex animate-marquee white-space-nowrap ">
        {logos.map((logo, index) => (
          <img
            key={index}
            src={logo}
            alt="company logo"
            className="mx-12 h-8 w-36 object-contain grayscle opacity-70 hover:grayscale-0 hover:opacity-100 trasition-all  "
          />
        ))}

        {/* Duplicate logos for seamless scrolling */}
        {logos.map((logo, index) => (
          <img
            key={`index-duplicate-${index}`}
            src={logo}
            alt="company logo"
            className="mx-12 h-8 w-36 object-contain grayscle opacity-70 hover:grayscale-0 hover:opacity-100 trasition-all  "
          />
        ))}
      </div>
    </div>
  );
};

export default CompanyLogo;
