import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { pricedeta } from "@/app/api/data";
import Image from "next/image";
import { getImagePrefix } from "@/utils/utils";

const CardSlider = () => {

  const settings = {
    autoplay: true,
    dots: true,
    arrows: false,
    infinite: true,
    autoplaySpeed: 2500,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    cssEase: "ease-in-out",
    responsive: [
      {
        breakpoint: 480,
        settings: { slidesToShow: 1 },
      },
      {
        breakpoint: 992,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 1200,
        settings: { slidesToShow: 3 },
      },
    ],
  };

  return (
    <div className="mt-0" id="services">

      {/* Section Heading */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-white">
          Our Services
        </h2>
        <p className="text-gray-400 mt-2">
          Smart digital solutions to grow your business
        </p>
      </div>

      <Slider {...settings}>
        {pricedeta.map((item, index) => (
          <div key={index} className="px-4">

            {/* Card */}
            <div
              className="bg-dark_grey bg-opacity-70 backdrop-blur-xl 
              border border-gray-700 rounded-2xl p-6 h-full
              transition-all duration-300 hover:-translate-y-2 
              hover:shadow-2xl hover:border-primary"
            >

              {/* Large Image */}
              <div className="flex justify-center mb-5">
                <div className="w-[80%] overflow-hidden rounded-xl">
                  <Image
                    src={`${getImagePrefix()}${item.icon}`}
                    alt={item.title}
                    width={500}
                    height={300}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="text-center">

                <h3 className="text-lg font-bold text-white mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-400">
                  {item.desc}
                </p>

              </div>

            </div>
          </div>
        ))}
      </Slider>

    </div>
  );
};

export default CardSlider;
