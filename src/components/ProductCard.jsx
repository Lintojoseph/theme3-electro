import { ShoppingCart } from "lucide-react";

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white p-4 rounded-lg flex flex-col h-full border border-gray-200 hover:shadow-xl transition group relative">

      {/* CATEGORY */}
      <div className="text-gray-400 text-xs mb-1">
        {product.category}
      </div>

      {/* TITLE */}
      <h3 className="text-electroBlue font-bold text-sm mb-4 min-h-[40px] hover:text-blue-700 cursor-pointer line-clamp-2">
        {product.title}
      </h3>

      {/* IMAGE */}
      <div className="flex-grow flex items-center justify-center mb-6 px-4">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-36 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* PRICE + CART */}
      <div className="flex justify-between items-center mt-auto border-t border-gray-100 pt-4">
        <div className="flex flex-col">
          {product.oldPrice && (
            <span className="text-xs text-gray-400 line-through">
              {product.oldPrice}
            </span>
          )}
          <span className="text-lg font-bold text-electroDark">
            {product.price}
          </span>
        </div>

        <button className="bg-gray-100 hover:bg-electroYellow text-electroDark rounded-full p-2 transition">
          <ShoppingCart size={18} />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;