import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Sell from './pages/Sell';
import Fresh from './pages/Fresh';
import Mobiles from './pages/Mobiles';
import Electronics from './pages/Electronics';
import Deals from './pages/Deals';
import CustomerService from './pages/CustomerService';
import Prime from './pages/Prime';
import HomeKitchen from './pages/HomeKitchen';
import AmazonPay from './pages/AmazonPay';
import NewReleases from './pages/NewReleases';
import Bestsellers from './pages/Bestsellers';
import MiniTV from './pages/MiniTV';
import Fashion from './pages/Fashion';
import AboutAmazon from './pages/AboutAmazon';
import Careers from './pages/Careers';
import PressReleases from './pages/PressReleases';
import AmazonScience from './pages/AmazonScience';
import FacebookPage from './pages/FacebookPage';
import TwitterPage from './pages/TwitterPage';
import InstagramPage from './pages/InstagramPage';
import SellOnAmazon from './pages/SellOnAmazon';
import AmazonAccelerator from './pages/AmazonAccelerator';
import ProtectBrand from './pages/ProtectBrand';
import GlobalSelling from './pages/GlobalSelling';
import Affiliate from './pages/Affiliate';
import FBA from './pages/FBA';
import YourAccount from './pages/YourAccount';
import ReturnsCentre from './pages/ReturnsCentre';
import PurchaseProtection from './pages/PurchaseProtection';
import AppDownload from './pages/AppDownload';
import Help from './pages/Help';
import Covid19 from './pages/Covid19';






function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="app">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/sell" element={<Sell />} />
            <Route path="/fresh" element={<Fresh />} />
            <Route path="/mobiles" element={<Mobiles />} />
            <Route path="/electronics" element={<Electronics />} />
            <Route path="/deals" element={<Deals />} />
            <Route path="/support" element={<CustomerService />} />
            <Route path="/prime" element={<Prime />} />
            <Route path="/home-kitchen" element={<HomeKitchen />} />
            <Route path="/amazon-pay" element={<AmazonPay />} />
            <Route path="/new-releases" element={<NewReleases />} />
            <Route path="/bestsellers" element={<Bestsellers />} />
            <Route path="/minitv" element={<MiniTV />} />
            <Route path="/fashion" element={<Fashion />} />
            <Route path="/about-amazon" element={<AboutAmazon />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/press-releases" element={<PressReleases />} />
            <Route path="/amazon-science" element={<AmazonScience />} />
            <Route path="/facebook" element={<FacebookPage />} />
            <Route path="/twitter" element={<TwitterPage />} />
            <Route path="/instagram" element={<InstagramPage />} />
            <Route path="/sell-on-amazon" element={<SellOnAmazon />} />
            <Route path="/amazon-accelerator" element={<AmazonAccelerator />} />
            <Route path="/protect-brand" element={<ProtectBrand />} />
            <Route path="/global-selling" element={<GlobalSelling />} />
            <Route path="/affiliate" element={<Affiliate />} />
            <Route path="/fba" element={<FBA />} />
            <Route path="/your-account" element={<YourAccount />} />
            <Route path="/returns-centre" element={<ReturnsCentre />} />
            <Route path="/purchase-protection" element={<PurchaseProtection />} />
            <Route path="/app-download" element={<AppDownload />} />
            <Route path="/help" element={<Help />} />
            <Route path="/covid-19" element={<Covid19 />} />
          </Routes>





        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
