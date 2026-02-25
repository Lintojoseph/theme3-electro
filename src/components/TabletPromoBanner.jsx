import React from "react";

const TabletPromoBanner = () => {
  return (
    <section className="w-full bg-[#f5f5f5] py-6">
      <div className="container mx-auto px-4">
        <div className="relative flex items-center justify-between rounded-xl bg-white overflow-hidden px-32 py-6">

          {/* LEFT CONTENT */}
          <div className="flex items-center gap-6 z-10">
            <h2 className="text-lg md:text-xl lg:text-2xl font-light tracking-wide text-slate-800">
              SHOP AND <span className="font-bold">SAVE BIG</span> ON HOTTEST TABLETS
            </h2>

            {/* PRICE BADGE */}
            <div className="bg-yellow-400 text-slate-900 px-5 py-3 rounded-lg font-bold text-lg leading-tight">
              <span className="block text-xs font-semibold uppercase">
                Starting at
              </span>
              <span>$79.99</span>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="hidden md:block absolute right-16 top-1/2 -translate-y-1/2">
            <img
              src="lenovo-tab-p12-pro-tablet.webp"
              alt="Tablet"
              className="h-36 lg:h-44 object-contain"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default TabletPromoBanner;