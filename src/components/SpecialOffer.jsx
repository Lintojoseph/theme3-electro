import { ShoppingCart } from 'lucide-react';

const SpecialOffer = () => {
    return (
        <div className="border-2 border-electroYellow rounded-2xl p-6 bg-white relative">
            <div className="absolute top-4 left-4 bg-electroDark text-white px-3 py-1 text-xs font-bold rounded">
                Special<br />Offer
            </div>
            <div className="absolute top-4 right-4 bg-electroYellow text-electroDark w-12 h-12 flex flex-col items-center justify-center font-bold text-xs rounded-full shadow-lg leading-tight">
                <span>Save</span>
                <span>$120</span>
            </div>

            <div className="mt-12 flex justify-center mb-6">
                <img
                    src="/game-console.jpg"
                    alt="Xbox Controller"
                    className="w-full h-auto object-contain"
                />
            </div>

            <div className="text-center mb-6">
                <h3 className="text-electroBlue font-bold text-lg mb-2 hover:text-blue-700 cursor-pointer">
                    Game Console Controller <br />+ USB 3.0 Cable
                </h3>
                <div className="flex justify-center items-end space-x-2">
                    <span className="text-gray-400 line-through text-lg">$99.00</span>
                    <span className="text-red-500 font-bold text-3xl">$79.00</span>
                </div>
            </div>

            <div className="mb-6">
                <div className="flex justify-between text-xs font-bold text-gray-500 mb-2">
                    <span>Available: <span className="text-electroDark">0</span></span>
                    <span>Already Sold: <span className="text-electroDark">0</span></span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div className="bg-electroYellow h-2.5 rounded-full" style={{ width: '0%' }}></div>
                </div>
            </div>

            <div className="text-center mb-4">
                <span className="text-xs font-bold text-gray-700 uppercase tracking-widest block mb-2">Hurry Up! Offer ends in:</span>
                <div className="flex justify-center space-x-2">
                    <div className="bg-gray-100 p-2 rounded w-12">
                        <div className="text-lg font-bold text-electroDark">00</div>
                        <div className="text-[10px] text-gray-500 uppercase">Hours</div>
                    </div>
                    <div className="text-xl font-bold text-gray-400 mt-2">:</div>
                    <div className="bg-gray-100 p-2 rounded w-12">
                        <div className="text-lg font-bold text-electroDark">00</div>
                        <div className="text-[10px] text-gray-500 uppercase">Mins</div>
                    </div>
                    <div className="text-xl font-bold text-gray-400 mt-2">:</div>
                    <div className="bg-gray-100 p-2 rounded w-12">
                        <div className="text-lg font-bold text-electroDark">00</div>
                        <div className="text-[10px] text-gray-500 uppercase">Secs</div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default SpecialOffer;
