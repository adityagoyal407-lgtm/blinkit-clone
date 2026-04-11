import React from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import Container from "./Container";
import ItemBox from "./ItemBox";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import {
  Dairy,
  Tobacco,
  Munchies,
  Hookah,
  Mouthfresheners,
  ColdDrinks,
  Candies,
} from "../data";

import NextArrow from "./NextArrow";
import PrevArrow from "./PrevArrow";

export default function ProductBox() {
  const categories = [
    { title: "Dairy, Bread & Eggs", data: Dairy, link: "/dairy" },
    { title: "Rolling paper & tobacco", data: Tobacco, link: "/tobacco" },
    { title: "Snacks & Munchies", data: Munchies, link: "/munchies" },
    { title: "Hookah", data: Hookah, link: "/hookah" },
    {
      title: "Mouth fresheners",
      data: Mouthfresheners,
      link: "/mouthfreshner",
    },
    { title: "Cold Drinks & Juices", data: ColdDrinks, link: "/colddrinks" },
    { title: "Candies & Gums", data: Candies, link: "/candies" },
  ];

  return (
    <Container>
      <div className="gap-x-5">
        {categories.map((cat, index) => (
          <ProductSection
            key={index}
            title={cat.title}
            data={cat.data}
            link={cat.link}
          />
        ))}
      </div>
    </Container>
  );
}

const ProductSection = ({ title, data, link }) => {
  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 3,
    variableWidth: true, //  iski help se item ki width change nhi hogi baar baar
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      { breakpoint: 1280, settings: { slidesToScroll: 2 } },
      { breakpoint: 1024, settings: { slidesToScroll: 2 } },
      { breakpoint: 768, settings: { slidesToScroll: 1 } },
      { breakpoint: 480, settings: { slidesToScroll: 1 } },
    ],
  };

  return (
    <section className="mb-10 relative">
      <div className="text-2xl pl-9 font-semibold text-[rgb(28,28,28)] px-3 h-[62px] flex items-center justify-between">
        {title}
        <Link to={link}>
          <span className="text-[14px] text-[rgb(12,131,31)] font-bold cursor-pointer">
            See all
          </span>
        </Link>
      </div>

      <div className="px-4 overflow-hidden">
        <Slider {...settings}>
          {data.slice(0, 15).map((product, idx) => (
            <div key={idx} className="px-2">
              <ItemBox product={product} />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};
