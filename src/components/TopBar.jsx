import { MapPin, Truck, ShoppingBag, User } from 'lucide-react';

const TopBar = () => {
    return (
        <div className="bg-white border-b border-gray-200 text-xs py-2 hidden md:block">
            <div className="container mx-auto flex justify-between items-center px-4 lg:px-0">
                <div className="text-gray-500">
                    Welcome to Worldwide Electronics Store
                </div>
                <div className="flex space-x-6 text-gray-600">
                    <a href="#" className="flex items-center hover:text-electroBlue transition">
                        <MapPin size={14} className="mr-1" /> Store Locator
                    </a>
                    <a href="#" className="flex items-center hover:text-electroBlue transition">
                        <Truck size={14} className="mr-1" /> Track Your Order
                    </a>
                    <a href="#" className="flex items-center hover:text-electroBlue transition">
                        <ShoppingBag size={14} className="mr-1" /> Shop
                    </a>
                    <a href="#" className="flex items-center hover:text-electroBlue transition">
                        <User size={14} className="mr-1" /> My Account
                    </a>
                </div>
            </div>
        </div>
    );
};

export default TopBar;
