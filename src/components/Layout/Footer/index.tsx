import React, { FC } from "react";
import Link from "next/link";
import { headerData } from "../Header/Navigation/menuData";
import { footerlabels } from "@/app/api/data";
import Image from "next/image";
import { Icon } from "@iconify/react";
import Logo from "../Header/Logo";

const Footer: FC = () => {
  return (
    <footer className="pt-16 bg-darkmode" id="contact">
      <div className="container mx-auto lg:max-w-screen-xl md:max-w-screen-md px-4">
        <div className="grid grid-cols-1 sm:grid-cols-12 lg:gap-20 md:gap-6 sm:gap-12 gap-6  pb-16">
          <div className="lg:col-span-4 md:col-span-6 col-span-6">
            <Logo />
            <div className="flex gap-6 items-center mt-8">
              <Link href="#" className="group">
                <Icon
                  icon="fa6-brands:facebook-f"
                  width="24"
                  height="24"
                  className="text-white group-hover:text-primary"
                />
              </Link>
              <Link href="#" className="group">
                <Icon
                  icon="fa6-brands:instagram"
                  width="24"
                  height="24"
                  className="text-white group-hover:text-primary"
                />
              </Link>
              <Link href="#" className="group">
                <Icon
                  icon="fa6-brands:x-twitter"
                  width="24"
                  height="24"
                  className="text-white group-hover:text-primary"
                />
              </Link>
            </div>
            <h3 className="text-white text-24 font-medium sm:mt-20 mt-12">
              2025 Copright | Leaf Logic
            </h3>
            
          </div>
          <div className="lg:col-span-4 md:col-span-4 col-span-6">
            <h4 className="text-white mb-4 font-medium text-24">Links</h4>
            <ul>
              {headerData.map((item, index) => (
                <li key={index} className="pb-4">
                  <Link
                    href={item.href}
                    className="text-white hover:text-primary text-17"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
<div className="lg:col-span-4 md:col-span-4 col-span-6">
  
  <h3 className="text-white text-24 font-medium">
    Contact Us
  </h3>

  <p className="text-muted text-opacity-60 text-18 mt-5">
    Get in touch with us anytime
  </p>

  <div className="flex flex-col gap-4 mt-6">

    {/* Email */}
    <div className="flex items-center gap-3">
      <Icon
        icon="mdi:email-outline"
        width="22"
        height="22"
        className="text-primary"
      />
      <span className="text-white text-16">
        info@yourcompany.com
      </span>
    </div>

    {/* Phone */}
    <div className="flex items-center gap-3">
      <Icon
        icon="mdi:phone-outline"
        width="22"
        height="22"
        className="text-primary"
      />
      <span className="text-white text-16">
        +94 77 123 4567
      </span>
    </div>

    {/* Address */}
    <div className="flex items-start gap-3">
      <Icon
        icon="mdi:map-marker-outline"
        width="22"
        height="22"
        className="text-primary mt-1"
      />
      <span className="text-white text-16 leading-relaxed">
        No 25, Main Street,<br />
        Colombo 07,<br />
        Sri Lanka
      </span>
    </div>

  </div>

</div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
