import { Menu, ChevronDown } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="bg-white border-b border-gray-200 hidden md:block">
            <div className="container mx-auto px-4 lg:px-0 flex justify-between items-center text-sm font-semibold">

                {/* All Departments Button */}
                <div className="bg-electroYellow text-black py-4 px-6 w-64 flex items-center justify-between cursor-pointer hover:bg-yellow-400 font-bold transition">
                    <div className="flex items-center">
                        <Menu size={18} className="mr-3" />
                        All Departments
                    </div>
                </div>

                {/* Main Links */}
                <div className="flex space-x-8 text-black flex-grow pl-6">
                    <a href="#" className="text-electroBlue relative group">
                        Home
                        <span className="absolute bottom-[-10px] left-0 w-full h-[2px] bg-electroBlue"></span>
                    </a>
                    <a href="#" className="hover:text-electroBlue transition">Catalog</a>
                    <a href="#" className="hover:text-electroBlue transition">Shop</a>
                    <a href="#" className="hover:text-electroBlue transition">Pages</a>
                    <a href="#" className="hover:text-electroBlue transition">Blog</a>
                    <a href="#" className="hover:text-electroBlue transition">Contact</a>
                </div>

                {/* Right Info */}
                <div className="text-gray-600 hidden lg:block">
                    Free Shipping on Orders $50+
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
