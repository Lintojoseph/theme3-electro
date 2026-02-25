import { Send, Facebook, Twitter, Instagram, Youtube, HelpCircle } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="mt-16 bg-white border-t border-gray-200">

            {/* Newsletter Section */}
            <div className="bg-electroYellow py-8 border-b border-gray-200">
                <div className="container mx-auto px-4 lg:px-0 flex flex-col md:flex-row items-center justify-between">
                    <div className="flex items-center space-x-4 mb-4 md:mb-0">
                        <Send size={24} className="text-black" />
                        <h3 className="font-bold text-xl uppercase text-black">Sign up to Newsletter</h3>
                        <span className="text-gray-700 hidden lg:inline-block ml-4 text-sm font-semibold">...and receive $20 coupon for first shopping.</span>
                    </div>

                    <div className="flex w-full md:w-auto max-w-sm ml-auto">
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            className="flex-grow rounded-l-full px-6 py-3 focus:outline-none border-none text-sm font-semibold text-gray-700"
                        />
                        <button className="bg-electroDark text-white px-8 py-3 rounded-r-full font-bold hover:bg-gray-800 transition">
                            Sign Up
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Footer Content */}
            <div className="container mx-auto px-4 lg:px-0 py-12 text-sm grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

                {/* Contact Info */}
                <div className="col-span-1 md:col-span-2 lg:col-span-1 border-r border-gray-200 pr-4">
                    <h1 className="text-4xl font-black tracking-tighter text-black flex items-center mb-6">
                        electro<span className="text-electroYellow text-lg ml-0.5 mt-2">.</span>
                    </h1>
                    <div className="flex items-center space-x-4 mb-6">
                        <HelpCircle size={32} className="text-electroYellow" strokeWidth={1} />
                        <div>
                            <p className="text-gray-400 text-xs">Got Questions ? Call us 24/7!</p>
                            <p className="text-xl font-bold text-black">(800) 8001-8588, (0600) 874 548</p>
                        </div>
                    </div>

                    <p className="font-bold text-black mb-1">Contact info</p>
                    <p className="text-gray-600 mb-6 w-3/4 leading-relaxed">17 Princess Road, London, Greater London NW1 8JR, UK</p>

                    <div className="flex space-x-4">
                        <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-electroYellow transition"><Facebook size={14} className="text-gray-600 hover:text-white" /></a>
                        <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-electroYellow transition"><Twitter size={14} className="text-gray-600 hover:text-white" /></a>
                        <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-electroYellow transition"><Instagram size={14} className="text-gray-600 hover:text-white" /></a>
                        <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-electroYellow transition"><Youtube size={14} className="text-gray-600 hover:text-white" /></a>
                    </div>
                </div>

                {/* Find it Fast */}
                <div className="ml-0 lg:ml-8">
                    <h4 className="font-bold text-black mb-6 uppercase tracking-wider text-xs">Find It Fast</h4>
                    <ul className="space-y-4 text-gray-500 font-semibold text-xs">
                        <li><a href="#" className="hover:text-electroBlue transition">Laptops & Computers</a></li>
                        <li><a href="#" className="hover:text-electroBlue transition">Cameras & Photography</a></li>
                        <li><a href="#" className="hover:text-electroBlue transition">Smart Phones & Tablets</a></li>
                        <li><a href="#" className="hover:text-electroBlue transition">Video Games & Consoles</a></li>
                        <li><a href="#" className="hover:text-electroBlue transition">TV & Audio</a></li>
                        <li><a href="#" className="hover:text-electroBlue transition">Gadgets</a></li>
                        <li><a href="#" className="hover:text-electroBlue transition">Car Electronic & GPS</a></li>
                    </ul>
                </div>

                {/* Useful Links */}
                <div>
                    <h4 className="font-bold text-black mb-6 uppercase tracking-wider text-xs text-transparent select-none">&nbsp;</h4>
                    <ul className="space-y-4 text-gray-500 font-semibold text-xs mt-[44px]">
                        <li><a href="#" className="hover:text-electroBlue transition">Printers & Ink</a></li>
                        <li><a href="#" className="hover:text-electroBlue transition">Software</a></li>
                        <li><a href="#" className="hover:text-electroBlue transition">Office Supplies</a></li>
                        <li><a href="#" className="hover:text-electroBlue transition">Computer Components</a></li>
                        <li><a href="#" className="hover:text-electroBlue transition">Accessories</a></li>
                    </ul>
                </div>

                {/* Customer Care */}
                <div>
                    <h4 className="font-bold text-black mb-6 uppercase tracking-wider text-xs">Customer Care</h4>
                    <ul className="space-y-4 text-gray-500 font-semibold text-xs">
                        <li><a href="#" className="hover:text-electroBlue transition">My Account</a></li>
                        <li><a href="#" className="hover:text-electroBlue transition">Track your Order</a></li>
                        <li><a href="#" className="hover:text-electroBlue transition">Customer Service</a></li>
                        <li><a href="#" className="hover:text-electroBlue transition">Returns/Exchange</a></li>
                        <li><a href="#" className="hover:text-electroBlue transition">FAQs</a></li>
                        <li><a href="#" className="hover:text-electroBlue transition">Product Support</a></li>
                    </ul>
                </div>

            </div>

            {/* Copyright */}
            <div className="bg-gray-100 py-6 border-t border-gray-200">
                <div className="container mx-auto px-4 lg:px-0 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 font-semibold">
                    <p>© Electro - All Rights Reserved</p>
                    <div className="flex space-x-2 mt-4 md:mt-0 opacity-50">
                        {/* Payment Icons */}
                        <div className="h-6 w-10 bg-gray-300 rounded"></div>
                        <div className="h-6 w-10 bg-gray-300 rounded"></div>
                        <div className="h-6 w-10 bg-gray-300 rounded"></div>
                        <div className="h-6 w-10 bg-gray-300 rounded"></div>
                        <div className="h-6 w-10 bg-gray-300 rounded"></div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
