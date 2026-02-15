import React from "react";
import Image from "next/image";

const aboutImagePlaceholder = "/hero/slide-1.jpg";

export default function AboutPage() {
  const cardBaseStyle =
    "bg-white/80 backdrop-blur-md shadow-lg rounded-[50px] p-8 md:p-12";
  // Updated to match Navbar blue (#1968b3)
  const titleStyle =
    "text-4xl md:text-5xl font-bold text-[#1968b3] mb-6 tracking-tight";
  const textStyle = "text-lg text-gray-600 leading-relaxed mb-6";

  return (
    <main className="min-h-screen w-full relative">
      {/* Hero Background: 
        Changed from bg-cyan-900 to bg-[#1968b3] to match Navbar logo/text 
      */}
      <div className="absolute top-0 left-0 w-full h-[60vh] bg-[#1968b3] rounded-b-[50px] -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-transparent"></div>

        <div className="h-full flex flex-col justify-center items-center text-center px-4 pt-20">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tighter">
            Our Story
          </h1>
          <p className="text-xl text-blue-50 max-w-2xl font-light">
            Building a sustainable future through innovation and collaboration.
          </p>
        </div>
      </div>

      {/* MAIN CONTENT CONTAINER */}
      <div className="w-full max-w-7xl mx-auto px-4 pt-[45vh] pb-20 space-y-8">
        {/* SECTION 1: Mission (Glassmorphism Card) */}
        <section className={cardBaseStyle}>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className={titleStyle}>Who We Are</h2>
              <p className={textStyle}>
                Finish Mondial is dedicated to transforming communities through
                sustainable sanitation and health initiatives. We believe that
                access to clean water and dignity is a fundamental human right.
              </p>
              <p className={textStyle}>
                Since our inception, we have worked tirelessly to bridge the gap
                between resources and needs, fostering a network of passionate
                individuals committed to change.
              </p>
              {/* Updated Button Colors */}
              <button className="border-2 border-[#1968b3] text-[#1968b3] rounded-full px-8 py-3 font-medium hover:bg-[#1968b3] hover:text-white transition-all duration-300 ease-in-out">
                LEARN MORE
              </button>
            </div>
            <div className="relative h-64 md:h-full w-full rounded-3xl overflow-hidden shadow-inner">
              <Image
                src={aboutImagePlaceholder}
                alt="Team working together"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </section>

        {/* SECTION 2: Stats / Values */}
        <section className="grid md:grid-cols-3 gap-6">
          {[
            { label: "Projects Completed", value: "150+" },
            { label: "Lives Impacted", value: "10k+" },
            { label: "Years Active", value: "12" },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[40px] p-8 text-center shadow-md hover:shadow-xl transition-all duration-300 border border-blue-50 group"
            >
              {/* Updated Stat Color */}
              <h3 className="text-5xl font-bold text-[#1968b3] mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.value}
              </h3>
              <p className="text-gray-500 font-medium tracking-wide uppercase text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </section>

        {/* SECTION 3: Vision (Simple Text) */}
        <section className={`${cardBaseStyle} text-center`}>
          <h2 className={titleStyle}>Our Vision</h2>
          <p className={`${textStyle} max-w-4xl mx-auto`}>
            To create a world where every community has the tools, knowledge,
            and infrastructure to thrive independently. We envision a future
            built on circular economies, where waste is valued as a resource and
            health is guaranteed for all.
          </p>
        </section>
      </div>
    </main>
  );
}
