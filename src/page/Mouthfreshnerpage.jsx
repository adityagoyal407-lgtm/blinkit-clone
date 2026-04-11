import React from "react";
import { Mouthfresheners } from "../data";
import ItemBox from "../Component/ItemBox";
import { Link } from "react-router";
import { IoIosArrowBack } from "react-icons/io";

export default function Mouthfreshnerpage() {
  return (
    <div>
      <div className="max-w-7xl mx-auto">
        <section className="rounded-[3px] shadow-[0_2px_2px_0_rgba(0,0,0,0.22)]">
          <div className="p-3 bg-white border-[.8px] border-[rgb(232,232,232)] flex items-center justify-between">
            <h1 className="text-[13px] font-semibold leading-[19.5px] text-[rgb(31,31,31)]">
              Mouth fresheners
            </h1>
            <Link to="/">
              {" "}
              <span className="inline-flex text-[13px] font-medium leading-[19.5px] text-[rgb(31,31,31)] items-center">
                <IoIosArrowBack size={17} /> Back to Home
              </span>
            </Link>
          </div>
          <div className="h-[75vh] overflow-scroll overflow-x-hidden scroll-smooth bg-[rgb(248,248, 251)]">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 pb-5 ">
              {Mouthfresheners.map((product, idx) => {
                return (
                  <div key={idx} className="p-1.5">
                    <ItemBox product={product} />
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
