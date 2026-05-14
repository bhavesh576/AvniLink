import React, { useState, useEffect } from 'react';
import { 
  Leaf, Menu, X, Search, ShieldCheck, MessageCircle, Mail, MapPin, 
  ChevronRight, CheckCircle, Users, Phone, Info, Box, Truck, Factory,
  Package, ShoppingBag, Home as HomeIcon, ChevronDown, Check
} from 'lucide-react';


// Theme Colors
const theme = {
  green: '#4C9A2A',
  darkGreen: '#2C5E1A',
  brown: '#8B5A2B',
  beige: '#F5F5DC',
  gray: '#F3F4F6',
  white: '#FFFFFF',
  text: '#333333'
};

// Mock Data
const categories = [
  { id: 'c1', name: 'Coconut Products', desc: 'Bowls, spoons, and coir scrubbers', icon: Box },
  { id: 'c2', name: 'Bamboo Products', desc: 'Toothbrushes, bottles, and utilities', icon: Leaf },
  { id: 'c3', name: 'Biodegradable Packaging', desc: 'Compostable bags and mailers', icon: Package },
  { id: 'c4', name: 'Recycled Paper Products', desc: 'Notebooks, pens, and paper bags', icon: Box },
  { id: 'c5', name: 'Jute & Cloth Bags', desc: 'Tote bags, grocery bags, and pouches', icon: ShoppingBag },
  { id: 'c6', name: 'Natural Fiber Products', desc: 'Banana fiber, hemp, and sisal items', icon: Leaf },
  { id: 'c7', name: 'Eco Home Decor', desc: 'Sustainable furnishings and decor', icon: HomeIcon },
  { id: 'c8', name: 'Agricultural Waste Products', desc: 'Plates and items from stubble/bagasse', icon: Factory }
];

const mockSellers = [
  { 
    id: 's1', name: "Kerala Coir & Coco", owner: "Rajesh K.", category: "Coconut Products", 
    location: "Kochi, Kerala", verified: true, phone: "919876543210", email: "contact@keralacoir.com", 
    desc: "We are direct manufacturers of 100% organic coconut shell bowls, spoons, and natural coir scrubbers. Supplying wholesale across India to sustainable stores and cafes.",
    products: ["Coconut Shell Bowls", "Coir Kitchen Scrubbers", "Neem Wood Spoons"], moq: "500 units"
  },
  { 
    id: 's2', name: "Assam Bamboo Works", owner: "Priya Sharma", category: "Bamboo Products", 
    location: "Guwahati, Assam", verified: true, phone: "919876543211", email: "info@assambamboo.in", 
    desc: "Empowering local artisans in Assam. We create premium, chemical-free bamboo utilities perfect for corporate gifting and eco-retailers.",
    products: ["Bamboo Toothbrushes", "Bamboo Water Bottles", "Corporate Gift Hampers"], moq: "100 units"
  },
  { 
    id: 's3', name: "EcoPack India", owner: "Amit Patel", category: "Biodegradable Packaging", 
    location: "Ahmedabad, Gujarat", verified: false, phone: "919876543212", email: "sales@ecopackindia.com", 
    desc: "Industrial manufacturers of cornstarch-based compostable courier bags and water-activated paper tapes. CPCB certified.",
    products: ["Compostable Mailer Bags", "Paper Tapes", "Corrugated Boxes"], moq: "2000 units"
  },
  { 
    id: 's4', name: "Prakriti Jute Traders", owner: "Vikram Singh", category: "Jute & Cloth Bags", 
    location: "Kolkata, West Bengal", verified: true, phone: "919876543213", email: "hello@prakritijute.com", 
    desc: "Wholesalers of export-quality jute bags, cotton canvas totes, and customized event pouches. Promoting plastic-free shopping since 2015.",
    products: ["Jute Grocery Bags", "Canvas Totes", "Drawstring Pouches"], moq: "250 units"
  }
];

const faqs = [
  { q: "How do I contact a seller?", a: "You can click the 'WhatsApp' button on any seller's profile to message them directly, or use the Inquiry Form to send them an email via our platform." },
  { q: "Is AvniLink free to use?", a: "Yes, AvniLink is completely free for buyers. Sellers can list their basic business profiles for free, with premium verification options available." },
  { q: "What does the 'Verified' badge mean?", a: "A verified badge means our team has manually checked the seller's GST details, business registration, and verified their product claims to ensure they are genuinely eco-friendly." },
  { q: "Can I buy single items?", a: "AvniLink is primarily a B2B platform. Most sellers have a Minimum Order Quantity (MOQ). Please check the seller's profile for their specific MOQ." }
];


// Layout Component
const Layout = ({ children, navigateTo, currentPage }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Categories', id: 'categories' },
    { name: 'Sellers', id: 'sellers' },
    { name: 'About Us', id: 'about' },
    { name: 'FAQ', id: 'faq' }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F4F6] text-[#333333] font-sans selection:bg-[#4C9A2A] selection:text-white">
      {/* Navigation */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            
            {/* Logo */}
            <div 
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => { navigateTo('home'); setIsMobileMenuOpen(false); }}
            >
              <Leaf className="w-7 h-7 text-[#4C9A2A]" />
              <span className="text-2xl font-bold text-[#2C5E1A] tracking-tight">AvniLink</span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => navigateTo(link.id)}
                  className={`text-sm font-medium transition-colors ${
                    currentPage === link.id ? 'text-[#4C9A2A]' : 'text-gray-600 hover:text-[#4C9A2A]'
                  }`}
                >
                  {link.name}
                </button>
              ))}
              <button
                onClick={() => navigateTo('becomeSeller')}
                className="bg-[#4C9A2A] text-white px-5 py-2 rounded text-sm font-medium hover:bg-[#2C5E1A] transition-colors shadow-sm"
              >
                Become a Seller
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-600 hover:text-[#4C9A2A]"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => { navigateTo(link.id); setIsMobileMenuOpen(false); }}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#4C9A2A] hover:bg-gray-50"
                >
                  {link.name}
                </button>
              ))}
              <button
                onClick={() => { navigateTo('becomeSeller'); setIsMobileMenuOpen(false); }}
                className="block w-full text-left px-3 py-2 mt-4 rounded-md text-base font-medium bg-[#4C9A2A] text-white"
              >
                Become a Seller
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-grow w-full">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#2C5E1A] text-white pt-12 pb-8 border-t-4 border-[#8B5A2B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <Leaf className="w-6 h-6 text-white" />
                <span className="text-2xl font-bold tracking-tight">AvniLink</span>
              </div>
              <p className="text-[#F5F5DC] text-sm max-w-md leading-relaxed">
                Connecting India’s Eco-Friendly Businesses. We are dedicated to building a trusted ecosystem for sustainable product manufacturers, small sellers, and eco-conscious wholesale buyers across India.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-lg mb-4 text-[#F5F5DC]">Platform</h3>
              <ul className="space-y-2 text-sm text-green-100">
                <li><button onClick={() => navigateTo('home')} className="hover:text-white transition">Home</button></li>
                <li><button onClick={() => navigateTo('categories')} className="hover:text-white transition">All Categories</button></li>
                <li><button onClick={() => navigateTo('sellers')} className="hover:text-white transition">Verified Sellers</button></li>
                <li><button onClick={() => navigateTo('becomeSeller')} className="hover:text-white transition">Register Business</button></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4 text-[#F5F5DC]">Support</h3>
              <ul className="space-y-2 text-sm text-green-100">
                <li><button onClick={() => navigateTo('about')} className="hover:text-white transition">About Us</button></li>
                <li><button onClick={() => navigateTo('contact')} className="hover:text-white transition">Contact Us</button></li>
                <li><button onClick={() => navigateTo('faq')} className="hover:text-white transition">FAQs</button></li>
                <li><button className="hover:text-white transition">Privacy Policy</button></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-[#4C9A2A] pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-green-200">
            <p>&copy; {new Date().getFullYear()} AvniLink India. All rights reserved.</p>
            <p className="mt-2 md:mt-0">Made with care for the Earth.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};


// Home Page
const HomePage = ({ navigateTo }) => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-[#F5F5DC] py-16 md:py-24 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-[#2C5E1A] text-sm font-medium mb-6">
            <Leaf className="w-4 h-4" /> B2B Eco-Marketplace
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#2C5E1A] mb-6 leading-tight max-w-4xl mx-auto">
            India’s Trusted Eco-Friendly Marketplace
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-10 leading-relaxed">
            Discover verified eco-friendly suppliers, sustainable products, recycling businesses, and eco manufacturers across India. Source ethically, directly from local creators.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={() => navigateTo('categories')}
              className="bg-[#4C9A2A] text-white px-8 py-3.5 rounded font-medium hover:bg-[#2C5E1A] transition shadow-sm flex items-center justify-center gap-2"
            >
              Explore Products <ChevronRight className="w-5 h-5" />
            </button>
            <button 
              onClick={() => navigateTo('becomeSeller')}
              className="bg-white text-[#4C9A2A] border-2 border-[#4C9A2A] px-8 py-3.5 rounded font-medium hover:bg-green-50 transition shadow-sm"
            >
              Become a Seller
            </button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#2C5E1A] mb-4">How AvniLink Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">A simple, transparent process to connect buyers with authentic sustainable businesses.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-[#F3F4F6] rounded-lg border border-gray-100 text-center hover:shadow-md transition">
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-gray-200">
                <Search className="w-7 h-7 text-[#8B5A2B]" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-[#2C5E1A]">1. Discover</h3>
              <p className="text-gray-600 leading-relaxed">Browse categories to find authentic, sustainable materials, products, and verified Indian manufacturers.</p>
            </div>
            
            <div className="p-8 bg-[#F3F4F6] rounded-lg border border-gray-100 text-center hover:shadow-md transition relative">
              {/* Connector Line (Desktop) */}
              <div className="hidden md:block absolute top-1/3 -left-4 w-8 border-t-2 border-dashed border-gray-300"></div>
              <div className="hidden md:block absolute top-1/3 -right-4 w-8 border-t-2 border-dashed border-gray-300"></div>
              
              <div className="bg-[#4C9A2A] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                <MessageCircle className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-[#2C5E1A]">2. Connect</h3>
              <p className="text-gray-600 leading-relaxed">Contact small businesses directly via WhatsApp or email forms. No hidden middleman fees.</p>
            </div>
            
            <div className="p-8 bg-[#F3F4F6] rounded-lg border border-gray-100 text-center hover:shadow-md transition">
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-gray-200">
                <Truck className="w-7 h-7 text-[#8B5A2B]" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-[#2C5E1A]">3. Source & Grow</h3>
              <p className="text-gray-600 leading-relaxed">Finalize your B2B orders directly with the supplier. Support local Indian businesses and grow sustainably.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="py-16 md:py-20 bg-[#F5F5DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-[#2C5E1A] mb-2">Browse Categories</h2>
              <p className="text-gray-700">Find the right sustainable products for your business needs.</p>
            </div>
            <button 
              onClick={() => navigateTo('categories')}
              className="hidden md:flex items-center gap-1 text-[#4C9A2A] font-semibold hover:text-[#2C5E1A] transition"
            >
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {categories.slice(0, 4).map((cat) => (
              <div 
                key={cat.id} 
                onClick={() => navigateTo('sellers')}
                className="bg-white p-6 rounded border border-gray-200 hover:shadow-md transition cursor-pointer group flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-[#F5F5DC] rounded-full flex items-center justify-center mb-4 group-hover:bg-[#4C9A2A] transition-colors">
                  <cat.icon className="w-8 h-8 text-[#8B5A2B] group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-bold text-[#333333] mb-1">{cat.name}</h3>
                <p className="text-sm text-gray-500">{cat.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <button 
              onClick={() => navigateTo('categories')}
              className="text-[#4C9A2A] font-semibold flex items-center justify-center w-full"
            >
              View All Categories <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#2C5E1A] mb-8">Building a Trusted Eco-Ecosystem</h2>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="bg-green-100 p-2 rounded shrink-0">
                    <ShieldCheck className="w-6 h-6 text-[#4C9A2A]" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[#333333] mb-1">Verified Eco Sellers</h4>
                    <p className="text-gray-600">We ensure businesses meet baseline sustainability and production criteria before granting the verification badge.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-[#F5F5DC] p-2 rounded shrink-0">
                    <Users className="w-6 h-6 text-[#8B5A2B]" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[#333333] mb-1">Support Small Indian Businesses</h4>
                    <p className="text-gray-600">Direct connections to local artisans, recyclers, and manufacturers across India without middleman markups.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-blue-50 p-2 rounded shrink-0">
                    <MessageCircle className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[#333333] mb-1">Easy B2B Connections</h4>
                    <p className="text-gray-600">Seamlessly integrate buying via direct WhatsApp links or simple business inquiry forms.</p>
                  </div>
                </li>
              </ul>
            </div>
            
            {/* Visual/Image Area */}
            <div className="bg-[#F3F4F6] rounded-xl p-8 border border-gray-200 relative">
               <div className="absolute top-0 right-0 -mt-4 -mr-4 bg-white p-3 shadow-md rounded border border-gray-100 flex items-center gap-2">
                 <ShieldCheck className="w-5 h-5 text-[#4C9A2A]" />
                 <span className="font-bold text-sm">100% Trusted</span>
               </div>
               <div className="aspect-square bg-[#F5F5DC] rounded-lg border border-[#E5E7EB] flex flex-col items-center justify-center text-center p-6 shadow-inner">
                  <Leaf className="w-16 h-16 text-[#8B5A2B] mb-4 opacity-50" />
                  <p className="text-[#8B5A2B] font-medium text-lg">Supporting Sustainable India</p>
                  <p className="text-sm text-gray-500 mt-2">Connecting 5,000+ buyers and sellers.</p>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};


const CategoriesPage = ({ navigateTo }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-[#2C5E1A] mb-2">Product Categories</h1>
      <p className="text-gray-600 mb-10">Browse our comprehensive directory of eco-friendly materials and products.</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <div 
            key={cat.id} 
            className="bg-white p-6 rounded border border-gray-200 hover:border-[#4C9A2A] hover:shadow-md transition flex flex-col h-full"
          >
            <div className="w-12 h-12 bg-[#F5F5DC] rounded flex items-center justify-center mb-4">
              <cat.icon className="w-6 h-6 text-[#8B5A2B]" />
            </div>
            <h3 className="font-bold text-[#333333] mb-2">{cat.name}</h3>
            <p className="text-sm text-gray-600 flex-grow mb-4">{cat.desc}</p>
            <button 
              onClick={() => navigateTo('sellers')}
              className="text-[#4C9A2A] font-medium text-sm text-left hover:underline flex items-center"
            >
              View Sellers <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const SellersPage = ({ navigateTo }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#2C5E1A] mb-2">Verified Sellers & Manufacturers</h1>
          <p className="text-gray-600">Connect directly with authentic eco-businesses across India.</p>
        </div>
        
        {/* Simple Filters Placeholder */}
        <div className="flex gap-2">
          <select className="border border-gray-300 rounded px-4 py-2 bg-white text-sm focus:outline-none focus:border-[#4C9A2A]">
            <option>All Categories</option>
            <option>Bamboo Products</option>
            <option>Coconut Products</option>
            <option>Packaging</option>
          </select>
          <select className="border border-gray-300 rounded px-4 py-2 bg-white text-sm focus:outline-none focus:border-[#4C9A2A]">
            <option>All Locations</option>
            <option>Kerala</option>
            <option>Assam</option>
            <option>Gujarat</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockSellers.map((seller) => (
          <div key={seller.id} className="bg-white rounded-lg border border-gray-200 p-6 flex flex-col hover:shadow-sm transition">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-xl font-bold text-[#333333]">{seller.name}</h3>
                  {seller.verified && <ShieldCheck className="w-5 h-5 text-[#4C9A2A]" title="Verified Seller" />}
                </div>
                <p className="text-sm font-medium text-[#8B5A2B]">{seller.category}</p>
              </div>
              <div className="bg-[#F3F4F6] p-2 rounded text-gray-500">
                <Factory className="w-6 h-6" />
              </div>
            </div>
            
            <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">{seller.desc}</p>
            
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {seller.location}</span>
              <span className="flex items-center gap-1"><Package className="w-4 h-4" /> MOQ: {seller.moq}</span>
            </div>
            
            <div className="flex gap-3 mt-auto pt-4 border-t border-gray-100">
              <button 
                onClick={() => navigateTo('sellerProfile', seller.id)}
                className="flex-1 bg-[#F3F4F6] text-[#333333] px-4 py-2 rounded font-medium hover:bg-gray-200 transition text-sm text-center"
              >
                View Profile
              </button>
              <button 
                className="flex-1 bg-[#25D366] text-white px-4 py-2 rounded font-medium hover:bg-green-600 transition text-sm flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> Contact
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};


const SellerProfilePage = ({ sellerId, navigateTo }) => {
  // Find seller or fallback to first
  const seller = mockSellers.find(s => s.id === sellerId) || mockSellers[0];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <button onClick={() => navigateTo('sellers')} className="text-sm text-gray-500 hover:text-[#4C9A2A] mb-6 flex items-center">
        &larr; Back to Sellers
      </button>

      {/* Profile Header Card */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-sm mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-2xl md:text-3xl font-bold text-[#333333]">{seller.name}</h1>
            {seller.verified && (
              <span className="flex items-center gap-1 bg-green-50 text-[#4C9A2A] text-xs px-2 py-1 rounded-full border border-green-200 font-medium">
                <ShieldCheck className="w-4 h-4" /> Verified
              </span>
            )}
          </div>
          <p className="text-[#8B5A2B] font-medium mb-3">{seller.category}</p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
            <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {seller.location}</span>
            <span className="flex items-center gap-1"><Users className="w-4 h-4" /> Contact: {seller.owner}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#25D366] text-white px-6 py-2.5 rounded font-medium hover:bg-green-600 transition shadow-sm">
            <MessageCircle className="w-5 h-5" /> WhatsApp
          </button>
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 px-6 py-2.5 rounded font-medium hover:bg-gray-50 transition shadow-sm">
            <Mail className="w-5 h-5" /> Send Inquiry
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="md:col-span-2">
          <div className="bg-white p-6 rounded-lg border border-gray-200 mb-8">
            <h2 className="text-xl font-bold text-[#2C5E1A] mb-4 border-b border-gray-100 pb-2">About the Business</h2>
            <p className="text-gray-700 leading-relaxed">
              {seller.desc}
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h2 className="text-xl font-bold text-[#2C5E1A] mb-4 border-b border-gray-100 pb-2">Products Offered</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {seller.products.map((product, idx) => (
                <li key={idx} className="flex items-center gap-2 text-gray-700 bg-[#F5F5DC] p-3 rounded text-sm font-medium">
                  <Check className="w-4 h-4 text-[#4C9A2A]" /> {product}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Product Gallery</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                 {[1,2,3].map((item) => (
                    <div key={item} className="aspect-square bg-[#F3F4F6] rounded border border-gray-200 flex flex-col items-center justify-center text-gray-400 text-xs">
                      <Box className="w-8 h-8 mb-2 opacity-50" />
                      Image {item}
                    </div>
                 ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Sidebar */}
        <div>
           <div className="bg-[#F5F5DC] p-6 rounded-lg border border-[#E5E7EB] sticky top-24">
             <h3 className="font-bold text-[#2C5E1A] mb-4 text-lg">Trade Information</h3>
             <ul className="space-y-4 text-sm text-gray-700">
               <li className="flex flex-col gap-1">
                 <span className="text-gray-500">Minimum Order (MOQ)</span>
                 <span className="font-semibold">{seller.moq}</span>
               </li>
               <li className="flex flex-col gap-1">
                 <span className="text-gray-500">Verification Status</span>
                 <span className="font-semibold text-[#4C9A2A] flex items-center gap-1">
                   {seller.verified ? <><ShieldCheck className="w-4 h-4"/> Verified Business</> : 'Pending'}
                 </span>
               </li>
               <li className="flex flex-col gap-1">
                 <span className="text-gray-500">Platform Member Since</span>
                 <span className="font-semibold">2023</span>
               </li>
             </ul>

             <div className="mt-6 pt-6 border-t border-[#8B5A2B]/20">
               <p className="text-xs text-gray-500 mb-3">Safety Tip: Always verify samples and payment terms before placing large wholesale orders.</p>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const BecomeSellerPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-sm border border-gray-200 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-[#4C9A2A]" />
          </div>
          <h2 className="text-2xl font-bold text-[#2C5E1A] mb-2">Registration Received!</h2>
          <p className="text-gray-600 mb-6">Thank you for joining AvniLink. Our verification team will review your business details and contact you within 24-48 hours.</p>
          <button 
            onClick={() => setSubmitted(false)}
            className="text-[#4C9A2A] font-medium hover:underline"
          >
            Submit another business
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F3F4F6] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#2C5E1A] mb-2">Register as a Seller</h1>
          <p className="text-gray-600">Join India's trusted network of eco-friendly manufacturers and suppliers.</p>
        </div>

        <div className="bg-white p-6 md:p-10 rounded-lg shadow-sm border border-gray-200">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="bg-blue-50 border border-blue-100 p-4 rounded-md mb-6 flex items-start gap-3">
              <Info className="w-5 h-5 text-blue-600 mt-0.5" />
              <p className="text-sm text-blue-800">
                AvniLink is strictly for businesses selling eco-friendly, biodegradable, recyclable, or sustainable products. Generic products will be rejected.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Business Name *</label>
                <input required type="text" className="w-full border border-gray-300 rounded p-2.5 focus:ring-1 focus:ring-[#4C9A2A] focus:border-[#4C9A2A] outline-none transition" placeholder="e.g. Green Earth Naturals" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Owner / Contact Person *</label>
                <input required type="text" className="w-full border border-gray-300 rounded p-2.5 focus:ring-1 focus:ring-[#4C9A2A] focus:border-[#4C9A2A] outline-none transition" placeholder="Full Name" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number (WhatsApp) *</label>
                <input required type="tel" className="w-full border border-gray-300 rounded p-2.5 focus:ring-1 focus:ring-[#4C9A2A] focus:border-[#4C9A2A] outline-none transition" placeholder="+91" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                <input required type="email" className="w-full border border-gray-300 rounded p-2.5 focus:ring-1 focus:ring-[#4C9A2A] focus:border-[#4C9A2A] outline-none transition" placeholder="business@email.com" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City & State *</label>
                <input required type="text" className="w-full border border-gray-300 rounded p-2.5 focus:ring-1 focus:ring-[#4C9A2A] focus:border-[#4C9A2A] outline-none transition" placeholder="e.g. Pune, Maharashtra" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Main Product Category *</label>
                <select required className="w-full border border-gray-300 rounded p-2.5 bg-white focus:ring-1 focus:ring-[#4C9A2A] focus:border-[#4C9A2A] outline-none transition">
                  <option value="">Select Category...</option>
                  {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                  <option value="other">Other Eco Products</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Product Description & Materials Used *</label>
              <textarea required rows={4} className="w-full border border-gray-300 rounded p-2.5 focus:ring-1 focus:ring-[#4C9A2A] focus:border-[#4C9A2A] outline-none transition" placeholder="Describe your manufacturing process, materials used, and why your product is sustainable..."></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Upload Product Images (Optional but recommended)</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:bg-gray-50 transition cursor-pointer">
                <p className="text-sm text-gray-500">Click to browse or drag and drop images here</p>
                <p className="text-xs text-gray-400 mt-1">JPG, PNG up to 5MB</p>
              </div>
            </div>

            <div className="pt-2">
              <button type="submit" className="w-full bg-[#4C9A2A] text-white font-bold py-3.5 rounded hover:bg-[#2C5E1A] transition-colors shadow-sm">
                Submit Registration for Verification
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};


const AboutPage = () => (
  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
    <div className="text-center mb-12">
      <Leaf className="w-12 h-12 text-[#4C9A2A] mx-auto mb-4" />
      <h1 className="text-4xl font-bold text-[#2C5E1A] mb-4">About AvniLink</h1>
      <p className="text-xl text-gray-600">Connecting India’s Eco-Friendly Businesses</p>
    </div>

    <div className="bg-white p-8 md:p-10 rounded-lg border border-gray-200 shadow-sm space-y-8 text-gray-700 leading-relaxed">
      <section>
        <h2 className="text-2xl font-bold text-[#333333] mb-3">Our Mission</h2>
        <p>AvniLink was founded with a single purpose: to make it easier for Indian businesses to source sustainable, eco-friendly materials and products. We believe that by creating a trusted B2B ecosystem, we can reduce reliance on single-use plastics and harmful materials.</p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-[#333333] mb-3">Why We Exist</h2>
        <p>While consumer awareness about eco-friendly products is rising, small manufacturers, rural artisans, and recyclers struggle to find B2B buyers. Conversely, corporations and retailers want to switch to sustainable packaging but don't know who to trust. AvniLink bridges this gap.</p>
      </section>

      <section className="bg-[#F5F5DC] p-6 rounded-lg border border-[#E5E7EB]">
        <h2 className="text-xl font-bold text-[#2C5E1A] mb-3">Our Core Values</h2>
        <ul className="list-disc list-inside space-y-2 text-[#8B5A2B]">
          <li><strong className="text-gray-800">Transparency:</strong> Honest communication between buyers and sellers.</li>
          <li><strong className="text-gray-800">Local Empowerment:</strong> Supporting Indian MSMEs and rural manufacturers.</li>
          <li><strong className="text-gray-800">Authenticity:</strong> Strict verification to prevent 'greenwashing'.</li>
        </ul>
      </section>
    </div>
  </div>
);

const ContactPage = () => {
  const [sent, setSent] = useState(false);
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold text-[#2C5E1A] mb-2 text-center">Contact Us</h1>
      <p className="text-gray-600 mb-12 text-center">Have a question about the platform? Reach out to our support team.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-xl font-bold text-[#333333] mb-6">Get in Touch</h3>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-[#F5F5DC] p-3 rounded">
                <Mail className="w-6 h-6 text-[#8B5A2B]" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">Email Address</p>
                <p className="text-gray-600">support@avnilink.in</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-[#F5F5DC] p-3 rounded">
                <Phone className="w-6 h-6 text-[#8B5A2B]" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">Phone</p>
                <p className="text-gray-600">+91 1800 123 4567 (Mon-Fri, 10am-6pm)</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-[#F5F5DC] p-3 rounded">
                <MapPin className="w-6 h-6 text-[#8B5A2B]" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">Office</p>
                <p className="text-gray-600">EcoTech Hub, Andheri East,<br/>Mumbai, Maharashtra 400069</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          {sent ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-8">
              <CheckCircle className="w-12 h-12 text-[#4C9A2A] mb-4" />
              <h3 className="text-xl font-bold text-[#333333] mb-2">Message Sent</h3>
              <p className="text-gray-600">We will get back to you shortly.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input required type="text" className="w-full border border-gray-300 rounded p-2.5 focus:border-[#4C9A2A] outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input required type="email" className="w-full border border-gray-300 rounded p-2.5 focus:border-[#4C9A2A] outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea required rows={4} className="w-full border border-gray-300 rounded p-2.5 focus:border-[#4C9A2A] outline-none"></textarea>
              </div>
              <button type="submit" className="w-full bg-[#4C9A2A] text-white font-bold py-3 rounded hover:bg-[#2C5E1A] transition">
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

const FAQPage = () => {
  const [openIdx, setOpenIdx] = useState(null);
  
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold text-[#2C5E1A] mb-2 text-center">Frequently Asked Questions</h1>
      <p className="text-gray-600 mb-10 text-center">Everything you need to know about the AvniLink platform.</p>

      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div key={idx} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <button 
              className="w-full text-left p-5 font-semibold text-[#333333] hover:bg-gray-50 flex justify-between items-center"
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
            >
              {faq.q}
              <ChevronDown className={`w-5 h-5 transition-transform ${openIdx === idx ? 'rotate-180 text-[#4C9A2A]' : 'text-gray-400'}`} />
            </button>
            {openIdx === idx && (
              <div className="p-5 pt-0 text-gray-600 border-t border-gray-100 mt-2">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};


// Main App Component
export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [params, setParams] = useState(null);

  // Simple state-based router
  const navigateTo = (page, pageParams = null) => {
    setCurrentPage(page);
    setParams(pageParams);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <HomePage navigateTo={navigateTo} />;
      case 'categories': return <CategoriesPage navigateTo={navigateTo} />;
      case 'sellers': return <SellersPage navigateTo={navigateTo} />;
      case 'sellerProfile': return <SellerProfilePage sellerId={params} navigateTo={navigateTo} />;
      case 'becomeSeller': return <BecomeSellerPage />;
      case 'about': return <AboutPage />;
      case 'contact': return <ContactPage />;
      case 'faq': return <FAQPage />;
      default: return <HomePage navigateTo={navigateTo} />;
    }
  };

  return (
    <Layout navigateTo={navigateTo} currentPage={currentPage}>
      {renderPage()}
    </Layout>
  );
}

/*
========================================================================
AVNILINK - BACKEND DATABASE SCHEMA (PostgreSQL / Supabase)
========================================================================
This schema is designed to be fully scalable and production-ready.

-- 1. Sellers Table
CREATE TABLE sellers (
    seller_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    business_name VARCHAR(255) NOT NULL,
    owner_name VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    city VARCHAR(100),
    state VARCHAR(100),
    phone VARCHAR(20) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    verification_status BOOLEAN DEFAULT FALSE,
    profile_image TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Categories Table
CREATE TABLE categories (
    category_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category_name VARCHAR(100) NOT NULL,
    seo_slug VARCHAR(100) UNIQUE NOT NULL,
    category_description TEXT,
    category_image TEXT
);

-- 3. Products Table
CREATE TABLE products (
    product_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    seller_id UUID REFERENCES sellers(seller_id) ON DELETE CASCADE,
    product_name VARCHAR(255) NOT NULL,
    category UUID REFERENCES categories(category_id),
    material_type VARCHAR(100),
    description TEXT,
    images TEXT[], -- Array of image URLs (Supabase Storage)
    moq INTEGER DEFAULT 1, -- Minimum Order Quantity
    pricing DECIMAL(10, 2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Inquiry Table (Messages sent via platform)
CREATE TABLE inquiries (
    inquiry_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    seller_id UUID REFERENCES sellers(seller_id),
    buyer_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'unread',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_sellers_city_state ON sellers(city, state);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_sellers_verified ON sellers(verification_status);
========================================================================
*/