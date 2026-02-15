"use client";

export default function InfoCard() {
  return (
    <section className="relative w-full py-24 bg-[#1968b3] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent pointer-events-none"></div>

      <div className="container px-4 md:px-6 relative z-10">
        <div className="group relative bg-white/80 backdrop-blur-md shadow-lg rounded-[50px] p-8 md:p-14 transition-all duration-500 hover:-translate-y-1 max-w-4xl mx-auto">
          <div className="text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-[#1968b3] mb-6 tracking-tight">
              What is <span className="text-[#0d3c6b]">Finish Mondial?</span>
            </h2>

            <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-10 max-w-2xl mx-auto">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
            <div className="flex justify-center">
              <button className="rounded-full border-2 border-[#1968b3] px-8 py-3 text-[#1968b3] font-medium tracking-wide hover:bg-[#1968b3] hover:text-white transition-all duration-300 shadow-sm hover:shadow-md uppercase text-sm md:text-base">
                Read our full story
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
