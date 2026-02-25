import { Search, Heart, RefreshCw, ShoppingCart, Menu, ChevronDown } from 'lucide-react';

const Header = () => {
    return (
        <header className="bg-white py-6 border-b border-gray-200">
            <div className="container mx-auto px-4 lg:px-0 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-electroDark">

                {/* Logo area */}
                <div className="flex items-center space-x-2">
                    <Menu className="md:hidden" size={24} />
                    <h1 className="text-3xl font-black tracking-tighter text-black flex items-center">
                        electro<span className="text-electroYellow text-lg ml-0.5 mt-2">.</span>
                    </h1>
                </div>

                {/* Search bar */}
                <div className="flex-grow max-w-2xl px-8 w-full">
                    <div className="flex rounded-full border-2 border-electroYellow overflow-hidden h-11 relative">
                        <input
                            type="text"
                            placeholder="Search for Products"
                            className="flex-grow px-4 py-2 focus:outline-none w-full border-none"
                        />
                        <div className="hidden md:flex items-center border-l bg-white border-gray-200 px-4 whitespace-nowrap text-sm cursor-pointer hover:bg-gray-50">
                            All Categories <ChevronDown size={14} className="ml-1 text-gray-500" />
                        </div>
                        <button className="bg-electroYellow text-black px-6 hover:bg-yellow-400 transition font-bold">
                            <Search size={20} />
                        </button>
                    </div>
                </div>

                {/* Icons */}
                <div className="flex items-center space-x-6">
                    <a href="#" className="hover:text-electroBlue group">
                        <div className="relative">
                            <RefreshCw size={26} strokeWidth={1.5} className="group-hover:animate-spin" />
                            <span className="absolute -top-1.5 -right-2 bg-electroYellow text-black text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                                0
                            </span>
                        </div>
                    </a>
                    <a href="#" className="hover:text-electroBlue relative group">
                        <Heart size={26} strokeWidth={1.5} className="group-hover:fill-current" />
                        <span className="absolute -top-1.5 -right-2 bg-electroYellow text-black text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                            0
                        </span>
                    </a>
                    <a href="#" className="flex items-center hover:text-electroBlue group">
                        <div className="relative mr-2">
                            <ShoppingCart size={26} strokeWidth={1.5} className="group-hover:fill-current" />
                            <span className="absolute -top-1.5 -right-2 bg-electroYellow text-black text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                                0
                            </span>
                        </div>
                        <span className="font-bold text-sm hidden lg:block">$178.00</span>
                    </a>
                </div>
            </div>
        </header>
    );
};

export default Header;
