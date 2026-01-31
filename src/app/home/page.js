"use client";

import React from "react";
import Component from "../components/page";
import CountUp from "react-countup";
import { data } from "../data/data";
import { areasofseo } from "../data/data";
import { cards } from "../data/data";
import { seotrafficdata } from "../data/data";
import { marketingContent } from "../data/data";
import { fields } from "../data/data";

export default function Seo() {
  return (
    <div>
      {/* HERO */}

      <div className="flex items-center justify-center xl:w-full">
        <img
          className="md:w-7xl h-20 sm:h-45 w-full"
          src="/Search-Engine-Optimization.jpg"
        ></img>
      </div>

      {/* CONTENT */}
      <section className="max-w-6xl mx-auto p-2">
        {data.map((dat, idx) => {
          return (
            <div
              key={idx}
              className={`flex flex-col max-w-340  p-2 md:just md:flex-row gap-8 mt-16 ${idx % 2 !== 0 ? "flex-col-reverse md:flex-row-reverse" : ""}`}
            >
              <img
                src={`${dat.img}`}
                className=" p-2 md:w-110"
                alt="image"
              ></img>
              <div className="md:flex flex-col">
                <h6 className="text-md font-medium">{dat.smallheading}</h6>
                <h1 className="text-4xl font-bold mt-2">{dat.heading}</h1>
                <p className="mt-4 leading text-justify">
                  {dat.paragraph}{" "}
                  <a href="#" className="text-blue-900 font-bold underline">
                    {dat.linkurl}
                  </a>
                </p>
              </div>
            </div>
          );
        })}
      </section>

      <div className="bg-orange-600 h-105  flex flex-col md:bg-[url(/seobanner.jpg)] items-center justify-center  w-full text-white">
        <h3 className="font-semibold text-sm">CHECK YOUR WEBSITE SEO SCORE</h3>
        <h1 className="text-3xl mt-3 font-bold text-center">
          How Your Website Is Performing?
        </h1>

        <form className="w-full mt-4 flex md:flex-row gap-2 md:items-center justify-center flex-col p-4">
          {fields.map((field, idx) => {
            return (
              <input
                key={idx}
                placeholder={field.place}
                className={`bg-white py-3 outline-none ${idx % 2 == 0 ? "md:min-w-100" : ""}  border max-w-146.25 border-gray-50 focus:border-blue-500  text-blue-400 placeholder:text-gray-500 rounded-xs`}
              ></input>
            );
          })}

          <button className="bg-green-500 max-w-146.25 md:min-w-60 text-white h-12 font-bold">
            GET YOUR REPORT
          </button>
        </form>
      </div>
      <section className="bg-[url('/wavybg.jpg')] relative -z-10 object-cover bg-no-repeat  min-h-auto">
        <div className="max-w-6xl mx-auto">
          {areasofseo.map((data, idx) => {
            return (
              <div
                key={idx}
                className="mt-25 flex flex-col md:flex md:flex-row md:items-center md:justify-center gap-10 p-7.5"
              >
                <div className="md:w1/2 text-right">
                  <h6 className="font-medium text-right text-md">
                    {data.minihead} <br></br>
                    {data.lead}
                  </h6>
                  <h3 className="font-bold text-4xl wrap text-right mt-2">
                    {data.head}
                  </h3>
                </div>

                <span className="md:w-1  md:h-40 md:bg-green-600"></span>

                <div className="text-justify md:w-1/2 ">
                  <span>{data.beforelinkpara}</span>
                  <a
                    href="#"
                    className="text-blue-900 font-extrabold underline"
                  >
                    {data.linktext}
                  </a>
                  <span>{data.afterlinkpara}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-10 justify-center">
          {cards.map((card, idx) => {
            return (
              <Component
                key={idx}
                cardimg={card.image}
                head={card.head}
                para={card.para}
              />
            );
          })}
        </div>
      </section>
      <section className="bg-[url('/Formbg.png')] flex flex-col items-center justify-center p-6 h-auto">
        <div className="text-white text-center p-5">
          <h1 className="font-bold text-5xl">{seotrafficdata.head}</h1>
          <h4 className="font-medium text-lg text-justify mt-8">
            {seotrafficdata.about}
          </h4>
        </div>
        <form className="bg-white h-100 w-full mt-20"></form>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:gap-12">
          <div className="flex-1 text-center md:text-left">
            <p className="font-semibold tracking-wider ">
              {marketingContent.tag}
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              {marketingContent.heading}
            </h2>

            <p className="text-gray-600 mt-6 leading-7 max-w-xl mx-auto md:mx-0">
              {marketingContent.description}
            </p>

            <div className="flex flex-col sm:flex-row sm:justify-center md:justify-start gap-6 mt-8">
              <div className="flex items-center gap-4">
                <img
                  src="/Successful-Projects-Icon.jpg"
                  className="h-14 w-14"
                  alt="Projects"
                />
                <div>
                  <CountUp
                    className="font-medium text-blue-500 text-3xl"
                    end={1530}
                    duration={3}
                  />
                  <p className="text-sm text-gray-600">Successful Projects</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <img
                  src="/Satisfied-Customers-Icon.jpg"
                  className="h-14 w-14"
                  alt="Customers"
                />
                <div>
                  <CountUp
                    className="font-medium text-blue-500 text-3xl"
                    end={1899}
                    duration={5}
                  />
                  <p className="text-sm text-gray-600">Satisfied Customers</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 mt-10 md:mt-0">
            <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-lg">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/a9DNuaNnPH0"
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
