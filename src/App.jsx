import TopBar from './components/TopBar';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import PromoOffers from './components/PromoOffers';
import MainContent from './components/MainContent';
import Footer from './components/Footer';
import TabletPromoBanner from './components/TabletPromoBanner';
import ProductHighlights from './components/ProductHighlights';

function App() {
  return (
    <div className="font-sans min-h-screen flex flex-col">
      <TopBar />
      <Header />
      <Navbar />

      <main className="flex-grow container mx-auto px-4 lg:px-0">
        <Banner />
        <PromoOffers />
        <MainContent />
        <TabletPromoBanner />
        <ProductHighlights />
      </main>

      <Footer />
    </div>
  );
}

export default App;
