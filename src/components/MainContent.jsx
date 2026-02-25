import SpecialOffer from './SpecialOffer';
import FeaturedGrid from './FeaturedGrid';

const MainContent = () => {
    return (
        <div className="flex flex-col lg:flex-row gap-8 mb-16">
            <div className="w-full lg:w-1/4">
                <SpecialOffer />
            </div>
            <div className="w-full lg:w-3/4">
                <FeaturedGrid />
            </div>
        </div>
    );
};

export default MainContent;
