import { ChevronRight } from "lucide-react";

const PromoOffers = () => {
  const promos = [
    { id: 1, title: "CATCH BIG DEALS ON THE CAMERAS", img: "/camera.jpg" },
    { id: 2, title: "CATCH BIG DEALS ON THE CAMERAS", img: "/laptop.jpg" },
    { id: 3, title: "CATCH BIG DEALS ON THE CAMERAS", img: "/home.jpg" },
    { id: 4, title: "CATCH BIG DEALS ON THE CAMERAS", img: "/VR.jpg" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {promos.map((promo) => (
        <div
          key={promo.id}
          className="bg-white p-5 rounded-xl flex items-center justify-between border border-gray-200 hover:shadow-lg transition group cursor-pointer"
        >
          {/* IMAGE */}
          <div className="w-1/3 flex justify-center">
            <img
              src={promo.img}
              alt={promo.title}
              className="max-h-24 object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          {/* CONTENT */}
          <div className="w-2/3 pl-4 flex flex-col justify-center">
            <h3 className="font-bold text-gray-800 text-sm leading-tight mb-3 group-hover:text-blue-600 transition uppercase">
              {promo.title}
            </h3>

            <div className="text-gray-500 font-semibold text-xs flex items-center uppercase">
              Shop now
              <span className="bg-yellow-400 text-white rounded-full p-1 ml-2 group-hover:bg-blue-600 transition">
                <ChevronRight size={12} strokeWidth={3} />
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PromoOffers;