const Banner = () => {
    return (
        <div className="bg-gray-100 rounded-lg overflow-hidden my-6 relative h-[450px] flex items-center bg-gradient-to-r from-gray-100 to-gray-200">

            {/* Text Content */}
            <div className="z-10 pl-16 w-1/2">
                <h2 className="text-gray-400 text-3xl font-light mb-1 tracking-wider uppercase">
                    The New
                </h2>
                <h1 className="text-electroDark text-6xl font-black uppercase leading-tight tracking-tighter mb-2">
                    Standard
                </h1>
                <p className="text-electroDark font-bold tracking-widest text-sm mb-6 uppercase">
                    Under favorable smartwatches
                </p>

                <div className="flex items-end mb-8 space-x-1">
                    <span className="text-gray-500 font-bold mb-1 text-sm">FROM</span>
                    <span className="text-5xl font-black text-electroDark">$749<sup className="text-xl align-top block mt-2 ml-1 inline-block">99</sup></span>
                </div>

                <button className="bg-electroYellow text-black px-8 py-3 rounded-full font-bold text-lg hover:bg-yellow-400 transition-colors shadow-md transform hover:-translate-y-1">
                    Start Buying
                </button>
            </div>

            {/* Mock Image using CSS for smartwatch */}
            <div className="absolute right-[-50px] top-[-20px] bottom-0 w-2/3 flex items-center justify-end overflow-hidden">
                {/* Placeholder image for Smartwatch */}
                <img
                    src="/watch.avif"
                    alt="Smartwatch"
                    className="w-[120%] h-auto object-cover transform rotate-0 ml-12"
                />
            </div>

        </div>
    );
};

export default Banner;
