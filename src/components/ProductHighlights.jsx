import { Star } from "lucide-react";

const featured = [
  {
    id: 1,
    title: "Purple Wireless Headphones Solo 2 HD",
    price: "$1149.00",
    image: "/bulb.jpg",
  },
  {
    id: 2,
    title: "Powerbank 1130 mAh Blue",
    price: "$210.00",
    image: "/home.jpg",
  },
  {
    id: 3,
    title: "Nerocool EN52377 Dead Silence Gaming Cube Case",
    price: "$180.00",
    image: "/game-console.jpg",
  },
];

const onSale = [
  {
    id: 1,
    title: "Yellow Earphones Waterproof with Bluetooth",
    price: "$110.00",
    oldPrice: "$250.00",
    image: "/VR.jpg",
  },
  {
    id: 2,
    title: "Camera C430W 4k Waterproof",
    price: "$899.00",
    oldPrice: "$1200.00",
    image: "/camera.jpg",
  },
  {
    id: 3,
    title: "Smartphone 6S 32GB LTE",
    price: "$2100.00",
    oldPrice: "$3299.00",
    image: "/smartphone.webp",
  },
];

const topRated = [
  {
    id: 1,
    title: "Smartwatch 2.0 LTE Wifi Waterproof",
    price: "$725.00",
    rating: 5,
    image: "/laserjet.jpg",
  },
  {
    id: 2,
    title: "22Mps Camera 6200U with 500GB SDcard",
    price: "$2999.00",
    rating: 4,
    image: "/camera.jpg",
  },
  {
    id: 3,
    title: "Full Color LaserJet Pro M452dn",
    price: "$439.00",
    rating: 4,
    image: "/VR.jpg",
  },
];

const Column = ({ title, items, showRating = false }) => (
  <div>
    <h3 className="text-lg font-semibold text-slate-900 mb-2">
      {title}
    </h3>
    <div className="w-12 h-0.5 bg-yellow-400 mb-6"></div>

    <div className="space-y-6">
      {items.map((item) => (
        <div key={item.id} className="flex gap-4">
          <img
            src={item.image}
            alt={item.title}
            className="w-16 h-16 object-contain"
          />

          <div>
            <h4 className="text-sm font-semibold text-blue-600 leading-snug hover:underline cursor-pointer">
              {item.title}
            </h4>

            {showRating && (
              <div className="flex gap-1 my-1">
                {[...Array(item.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>
            )}

            <div className="flex items-center gap-2">
              <span className="font-medium text-slate-900">
                {item.price}
              </span>
              {item.oldPrice && (
                <span className="text-sm text-gray-400 line-through">
                  {item.oldPrice}
                </span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ProductHighlights = () => {
  return (
    <section className="py-14 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          
          {/* LEFT COLUMNS */}
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-10">
            <Column title="Featured Products" items={featured} />
            <Column title="Onsale Products" items={onSale} />
            <Column title="Top Rated Products" items={topRated} showRating />
          </div>

          {/* RIGHT PROMO */}
          <div className="hidden lg:block">
            <div className="relative bg-gray-100 rounded-lg overflow-hidden h-full flex items-center justify-center p-6">
              <img
                src="/VR.jpg"
                alt="Promo"
                className="object-contain"
              />
              <div className="absolute top-6 right-6 text-right">
                <p className="text-sm uppercase text-gray-600">
                  Starting at
                </p>
                <p className="text-2xl font-bold text-slate-900">
                  $129.99
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProductHighlights;