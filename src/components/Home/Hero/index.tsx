"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import BuyCrypto from "./buy-form";
import SellCrypto from "./sell-form";
import LetsTalkForm from "./lets-talk-form";
import CardSlider from "./slider";
import { useEffect, useRef, useState, useCallback } from "react";
import { Icon } from "@iconify/react/dist/iconify.js";
import { getImagePrefix } from "@/utils/utils";

const Hero = () => {
  const [isBuying, setIsBuyingOpen] = useState(false);
  const [isSelling, setIsSellingOpen] = useState(false);
  const[ isLetsTalk, setIsLetsTalkOpen] = useState(false);
  const BuyRef = useRef<HTMLDivElement>(null);
  const SellRef = useRef<HTMLDivElement>(null);
  const LetsTalkRef = useRef<HTMLDivElement>(null);

  const handleClickOutside = useCallback(
    (event: MouseEvent) => {
      if (BuyRef.current && !BuyRef.current.contains(event.target as Node)) {
        setIsBuyingOpen(false);
      }
      if (SellRef.current && !SellRef.current.contains(event.target as Node)) {
        setIsSellingOpen(false);
      }
      if (LetsTalkRef.current && !LetsTalkRef.current.contains(event.target as Node)) {
        setIsLetsTalkOpen(false);
      }
    },
    [BuyRef, SellRef, LetsTalkRef]
  );

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [handleClickOutside]);

  useEffect(() => {
    document.body.style.overflow = isBuying || isSelling || isLetsTalk ? "hidden" : "";
  }, [isBuying, isSelling, isLetsTalk]);

  const leftAnimation = {
    initial: { x: "-100%", opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: "-100%", opacity: 0 },
    transition: { duration: 0.6 },
  };

  const rightAnimation = {
    initial: { x: "100%", opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: "100%", opacity: 0 },
    transition: { duration: 0.6 },
  };

  return (
    <section
      className="relative md:pt-40 md:pb-5 py-20 overflow-hidden z-1"
      id="main-banner"
    >
      <div className="container mx-auto lg:max-w-screen-xl px-4">
        <div className="grid grid-cols-12">
          <motion.div {...leftAnimation} className="lg:col-span-5 col-span-12">
            <div className="flex gap-6 items-center lg:justify-start justify-center mb-5 mt-24">
              <Image
                src= {`images/icons/icon-bag.svg`}
                alt="icon"
                width={40}
                height={40}
              />
              <p className="text-white sm:text-28 text-18 mb-0">
                In the digital <span className="text-primary">Era</span>
              </p>
            </div>
            <h1 className="font-medium lg:text-76 md:text-70 text-54 lg:text-start text-center text-white mb-10">
              Build. Launch.  <span className="text-primary">Shine </span> Online {" "}
              With <br></br><span className="text-primary">Leaf Logic</span>!
            </h1>
            <div className="flex items-center md:justify-start justify-center gap-8 pb-5">
              {/*<button
                className="bg-primary border border-primary rounded-lg text-21 font-medium hover:bg-transparent hover:text-primary text-darkmode py-2 px-7 z-50"
                onClick={() => setIsBuyingOpen(true)}
              >
                Contact Us
              </button>*/}
              <button
                className="bg-transparent border border-primary rounded-lg text-21 font-medium hover:bg-primary hover:text-darkmode text-primary py-2 px-7"
                onClick={() => setIsLetsTalkOpen(true)}
              >
                Let's Talk
              </button>
            </div>
            <div className="flex items-center md:justify-start justify-center gap-12 mt-20">
              {/*<Link href="#" className="hover:scale-110 duration-300">
                <Image
                  src={`${getImagePrefix()}images/hero/playstore.png`}
                  alt="Play Store"
                  width={240}
                  height={70}
                />
              </Link>
              <Link href="#" className="hover:scale-110 duration-300">
                <Image
                  src= {`${getImagePrefix()}images/hero/applestore.png`}
                  alt="App Store"
                  width={240}
                  height={70}
                />
              </Link>*/}
            </div>
          </motion.div>
          <motion.div
            {...rightAnimation}
            className="col-span-7 lg:block hidden"
          >
            <div className="ml-20 -mr-64 pr-10 mr-2 mt-10">
              <Image
                src= {`${getImagePrefix()}images/hero/development.png`}
                alt="Banner"
                width={1050}
                height={1050}
              />
            </div>
          </motion.div>
        </div>
        <CardSlider />
      </div>
      <div className="absolute w-50 h-50 bg-gradient-to-bl from-tealGreen from-50% to-charcoalGray to-60% blur-400 rounded-full -top-64 -right-14 -z-1"></div>

      {/* Modal for Let's Talk */}
      {isLetsTalk && (
        <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div
            ref={LetsTalkRef}
            className="relative w-full max-w-md overflow-hidden rounded-lg px-8 pt-14 pb-8 z-999 text-center bg-dark_grey bg-opacity-90 backdrop-blur-md"
          >
            <button
              onClick={() => setIsLetsTalkOpen(false)}
              className="absolute top-0 right-0 mr-8 mt-8 dark:invert"
              aria-label="Close Let's Talk Modal"
            >
              <Icon
                icon="tabler:x"
                className="text-white hover:text-primary text-24 inline-block me-2"
              />
            </button>
            <LetsTalkForm />
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
