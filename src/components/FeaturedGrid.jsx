import ProductCard from './ProductCard';

const FeaturedGrid = () => {
    const tabs = ['Featured', 'On Sale', 'Top Rated'];

    const products = [
        { id: 1, category: 'Speakers', title: 'Wireless Audio System Multiroom...', price: '$229.00', image: '/home.jpg' },
        { id: 2, category: 'Tablets', title: 'Tablet White EliteBook Revolve...', price: '$1326.00', image: '/tablet.jpg', oldPrice: '$1500.00' },
        { id: 3, category: 'Headphones', title: 'Purple Solo 2 Wireless', price: '$248.00', image: '/camerawaterproof.jpg' },
        { id: 4, category: 'Smartphones', title: 'Smartphone 6S 32GB LTE', price: '$125.00', image: '/smartphone.webp' },
        { id: 5, category: 'Cameras', title: 'Purple Solo 2 Wireless', price: '$85.00', image: '/camerawaterproof.jpg' },
        { id: 6, category: 'Laptops', title: 'Tablet White EliteBook Revolve...', price: '$1200.00', image: '/laptop.jpg' },
        { id: 7, category: 'Gaming', title: 'Game Console Controller + USB...', price: '$72.00', image: '/gameconsole.jpg' },
        { id: 8, category: 'Accessories', title: 'Smartwatch 3.0 G', price: '$199.00', image: '/watch.avif' },
    ];

    return (
        <div>
            <div className="flex justify-center space-x-8 mb-8 border-b border-gray-200 pb-2">
                {tabs.map((tab, idx) => (
                    <h2 key={tab} className={`font-bold text-lg cursor-pointer transition ${idx === 0 ? 'text-electroDark border-b-2 border-electroDark pb-2' : 'text-gray-400 hover:text-electroDark hover:border-b-2 hover:border-gray-400 pb-2'}`}>
                        {tab}
                    </h2>
                ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default FeaturedGrid;
