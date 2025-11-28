import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import { PageView, Product, CartItem, Language } from './types';
import { COMPANY_NAME, PRODUCTS } from './constants';
import AIChatbot from './components/AIChatbot';
import { ArrowRight, CheckCircle, Shield, Award, Users, ZoomIn, ArrowUpDown, Quote, Eye, X, Factory, Truck, Settings, MapPin, Phone, Mail, Minus, Plus, ShoppingBag, Trash2, Search, ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import { translations } from './translations';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageView>(PageView.HOME);
  const [currentLang, setCurrentLang] = useState<Language>('en');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Cart State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Quick View Carousel State
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Translation Helper
  const t = translations[currentLang];

  useEffect(() => {
    // Ensure standard light mode is active by default
    document.documentElement.classList.remove('dark');
  }, []);

  // Helper to scroll top on nav change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  // Reset carousel index when modal opens
  useEffect(() => {
     if (selectedProduct) {
       setCurrentImageIndex(0);
     }
  }, [selectedProduct]);

  // Handle Search
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // Automatically switch to products page if searching
    if (query.trim().length > 0 && currentPage !== PageView.PRODUCTS) {
      setCurrentPage(PageView.PRODUCTS);
      // Reset category to All to search everything
      setSelectedCategory('All');
    }
  };

  // Cart Functions
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const Hero = () => (
    <div className="relative bg-slate-900 overflow-hidden h-[700px] flex items-center">
      <div className="absolute inset-0 z-0">
         <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-slate-900/30 z-10" />
         <img 
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2000&auto=format&fit=crop" 
            alt="Automotive Excellence" 
            className="w-full h-full object-cover opacity-90"
         />
      </div>
      
      <div className="relative z-20 container mx-auto px-4 md:px-6">
        <div className="max-w-4xl animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 backdrop-blur-sm px-4 py-2 rounded-full mb-8">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            <span className="text-red-100 text-xs font-bold uppercase tracking-widest">{t.tagline}</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] mb-8 tracking-tight">
            {t.hero_title} <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">{t.hero_title_highlight}</span>
          </h1>
          
          <p className="text-slate-300 text-lg md:text-xl mb-10 max-w-xl leading-relaxed font-light">
            {t.hero_desc}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => setCurrentPage(PageView.PRODUCTS)}
              className="group bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-full flex items-center justify-center gap-3 transition-all shadow-[0_0_20px_rgba(220,38,38,0.3)] hover:shadow-[0_0_30px_rgba(220,38,38,0.5)] transform hover:-translate-y-1"
            >
              {t.explore_products} <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => setCurrentPage(PageView.CONTACT)}
              className="bg-white/5 backdrop-blur-md border border-white/20 text-white hover:bg-white hover:text-slate-900 font-bold py-4 px-8 rounded-full transition-all flex items-center justify-center transform hover:-translate-y-1"
            >
              {t.contact_sales}
            </button>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-50 dark:from-slate-950 to-transparent z-10 pointer-events-none transition-colors duration-300"></div>
    </div>
  );

  const StatsRow = () => (
    <div className="bg-slate-50 dark:bg-slate-950 py-12 -mt-8 relative z-20 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-black/50 p-8 md:p-12 border border-slate-100 dark:border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-100 dark:divide-slate-800">
          <div className="text-center px-4 animate-fade-in-up delay-100">
            <div className="text-4xl font-extrabold text-slate-900 dark:text-white mb-2">25+</div>
            <div className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{t.years_exp}</div>
          </div>
          <div className="text-center px-4 animate-fade-in-up delay-200">
            <div className="text-4xl font-extrabold text-slate-900 dark:text-white mb-2">500+</div>
            <div className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{t.clients_served}</div>
          </div>
          <div className="text-center px-4 animate-fade-in-up delay-300">
            <div className="text-4xl font-extrabold text-slate-900 dark:text-white mb-2">1M+</div>
            <div className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{t.products_sold}</div>
          </div>
          <div className="text-center px-4 animate-fade-in-up delay-300">
            <div className="text-4xl font-extrabold text-slate-900 dark:text-white mb-2">ISO</div>
            <div className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{t.iso_cert}</div>
          </div>
        </div>
      </div>
    </div>
  );

  const GallerySection = () => {
    const images = [
      { url: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=600&auto=format&fit=crop", label: "Manufacturing" },
      { url: "https://images.unsplash.com/photo-1616789916380-41b6f32d239f?q=80&w=600&auto=format&fit=crop", label: "Quality Control" },
      { url: "https://images.unsplash.com/photo-1517524008697-543264db7e59?q=80&w=600&auto=format&fit=crop", label: "Inventory" },
      { url: "https://images.unsplash.com/photo-1580273916550-e323be2ea530?q=80&w=600&auto=format&fit=crop", label: "Global Shipping" }
    ];

    return (
      <div className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
             <div className="animate-fade-in-up">
                <span className="text-red-600 font-bold text-sm tracking-wider uppercase mb-2 block">Our Facilities</span>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">Visual Excellence</h2>
                <p className="text-slate-600 dark:text-slate-400 max-w-lg">State-of-the-art manufacturing processes ensuring precision in every product.</p>
             </div>
             <button onClick={() => setCurrentPage(PageView.PRODUCTS)} className="group flex items-center gap-2 text-slate-900 dark:text-white font-bold hover:text-red-600 dark:hover:text-red-500 transition-colors mt-6 md:mt-0">
               {t.explore_products} <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
             </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {images.map((item, idx) => (
              <div key={idx} className={`relative group overflow-hidden rounded-2xl h-80 shadow-lg cursor-pointer animate-fade-in-up`} style={{ animationDelay: `${idx * 100}ms` }}>
                <img 
                  src={item.url} 
                  alt={`Gallery ${idx}`} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition duration-1000 ease-out" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition duration-500"></div>
                <div className="absolute bottom-6 left-6 text-white transform translate-y-2 group-hover:translate-y-0 transition duration-500">
                  <p className="font-bold text-lg">{item.label}</p>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-500">
                  <div className="bg-white/20 backdrop-blur-md p-3 rounded-full">
                    <ZoomIn className="text-white" size={24} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const TestimonialsSection = () => {
    const testimonials = [
      {
        id: 1,
        name: "Rajesh Kumar",
        company: "TransLogistics India",
        text: "Vasus Brakes improved our fleet's safety record significantly. The HCV linings last much longer than our previous supplier, reducing our maintenance downtime.",
        role: "Fleet Manager"
      },
      {
        id: 2,
        name: "Anita Desai",
        company: "AgriTech Solutions",
        text: "The oil-immersed tractor brakes are top-notch. We use them in all our heavy-duty agricultural rental equipment. The durability in wet conditions is outstanding.",
        role: "Operations Director"
      },
      {
        id: 3,
        name: "Vikram Singh",
        company: "Metro City Transport",
        text: "Reliable and cost-effective. The noise reduction in the ceramic brake pads is noticeable, and passenger comfort has improved. Highly recommended.",
        role: "Maintenance Head"
      }
    ];

    return (
      <div className="py-24 bg-white dark:bg-slate-900 relative overflow-hidden transition-colors duration-300">
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-50 dark:bg-red-900/10 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-slate-50 dark:bg-slate-800/30 rounded-full blur-3xl opacity-50 translate-y-1/2 -translate-x-1/2"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 animate-fade-in-up">
            <span className="text-red-600 font-bold text-sm tracking-wider uppercase mb-2 block">Testimonials</span>
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">{t.testimonials_title}</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
              Don't just take our word for it. Hear what our partners across India have to say about our performance and reliability.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={t.id} className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group animate-fade-in-up" style={{ animationDelay: `${idx * 150}ms` }}>
                <Quote className="text-red-100 dark:text-red-900/40 mb-6 group-hover:text-red-200 dark:group-hover:text-red-800/60 transition-colors" size={56} />
                <p className="text-slate-700 dark:text-slate-300 mb-8 leading-relaxed font-medium relative z-10">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-600 rounded-full flex items-center justify-center text-lg font-bold text-slate-600 dark:text-slate-300 flex-shrink-0 border border-slate-200 dark:border-slate-600">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">{t.name}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wide">{t.role}</p>
                    <p className="text-xs text-red-600 dark:text-red-400 font-medium mt-0.5">{t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqs = [
      { 
        q: "What types of vehicles do your products support?", 
        a: "We specialize in friction materials for Heavy Commercial Vehicles (Tata, Leyland, BharatBenz), Agricultural Tractors (Mahindra, John Deere), Passenger Cars (Maruti, Hyundai), and various Industrial Machinery applications." 
      },
      { 
        q: "Do you offer asbestos-free brake linings?", 
        a: "Yes, we are committed to safety and environmental standards. The majority of our premium product line utilizes advanced Non-Asbestos Organic (NAO) and Ceramic technologies." 
      },
      { 
        q: "How can I request a price quote?", 
        a: "You can easily request a quote by adding products to your cart and clicking 'Request Quote', or by contacting our sales team directly via the Contact page form, email, or phone." 
      },
      { 
        q: "Do you ship internationally?", 
        a: "Absolutely. We have a robust global logistics network and currently export our friction materials to clients in over 15 countries across the Middle East, Africa, and Southeast Asia." 
      },
      { 
        q: "What is the typical lead time for large orders?", 
        a: "Standard stock items are processed within 2-3 business days. Large custom manufacturing orders typically require 2-4 weeks depending on the volume and specifications." 
      },
      {
        q: "Are your products ISO certified?",
        a: "Yes, Vasus Brakes India is an ISO 9001:2015 certified company, ensuring that our manufacturing processes and quality control meet stringent international standards."
      }
    ];

    return (
      <div id="faq" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 border-t border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4 md:px-6">
           <div className="text-center mb-12 animate-fade-in-up">
            <span className="text-red-600 font-bold text-sm tracking-wider uppercase mb-2 block">Common Questions</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6">{t.faq_title}</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Everything you need to know about our products and services.
            </p>
           </div>
           
           <div className="max-w-3xl mx-auto space-y-4">
             {faqs.map((faq, idx) => (
               <div key={idx} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-md transition-shadow animate-fade-in-up" style={{ animationDelay: `${idx * 100}ms` }}>
                 <button 
                   onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                   className="w-full flex justify-between items-center p-6 text-left focus:outline-none hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                 >
                   <span className="font-bold text-slate-900 dark:text-white text-lg pr-8">{faq.q}</span>
                   <ChevronDown 
                     className={`text-slate-400 flex-shrink-0 transition-transform duration-300 ${openIndex === idx ? 'rotate-180 text-red-600' : ''}`} 
                     size={20} 
                   />
                 </button>
                 <div 
                   className={`overflow-hidden transition-all duration-300 ease-in-out ${
                     openIndex === idx ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                   }`}
                 >
                   <div className="p-6 pt-0 text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-50 dark:border-slate-800">
                     {faq.a}
                   </div>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </div>
    );
  };

  const ProductList = () => {
    const [sortOrder, setSortOrder] = useState<'default' | 'asc' | 'desc'>('default');
    
    // Filter by Category AND Search Query
    const filteredProducts = PRODUCTS.filter(p => {
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesSearch = searchQuery === '' || 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()));
      
      return matchesCategory && matchesSearch;
    });

    const sortedProducts = [...filteredProducts].sort((a, b) => {
      if (sortOrder === 'asc') {
        return a.price - b.price;
      } else if (sortOrder === 'desc') {
        return b.price - a.price;
      }
      return 0; // Default order
    });

    const categories = ['All', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];

    const nextImage = () => {
       if (selectedProduct && selectedProduct.images) {
         setCurrentImageIndex((prev) => (prev + 1) % selectedProduct.images.length);
       }
    };

    const prevImage = () => {
       if (selectedProduct && selectedProduct.images) {
         setCurrentImageIndex((prev) => (prev - 1 + selectedProduct.images.length) % selectedProduct.images.length);
       }
    };

    return (
      <div className="py-16 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors duration-300">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 animate-fade-in-up">
            <span className="text-red-600 font-bold text-sm tracking-wider uppercase mb-2 block">{t.our_catalog}</span>
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              {searchQuery ? `Search Results for "${searchQuery}"` : t.premium_friction}
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
              {t.catalog_desc}
            </p>
          </div>

          {/* Filter and Sort Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12 animate-fade-in-up delay-100 sticky top-24 z-30 bg-slate-50/90 dark:bg-slate-950/90 backdrop-blur-sm py-4">
            {/* Categories */}
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => { setSelectedCategory(cat); setSearchQuery(''); }}
                  className={`px-5 py-2.5 rounded-full text-sm font-bold tracking-wide transition-all transform hover:-translate-y-0.5 ${
                    selectedCategory === cat && !searchQuery
                      ? 'bg-red-600 text-white shadow-lg shadow-red-600/30' 
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 hover:text-red-600 dark:hover:text-red-400 hover:shadow-md border border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-3 bg-white dark:bg-slate-900 px-5 py-2.5 rounded-full border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition">
              <ArrowUpDown size={16} className="text-slate-400" />
              <span className="text-sm text-slate-500 dark:text-slate-400 font-medium whitespace-nowrap">{t.sort_price}:</span>
              <select 
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as any)}
                className="text-sm font-bold text-slate-700 dark:text-slate-200 bg-transparent border-none outline-none cursor-pointer focus:ring-0"
              >
                <option value="default" className="bg-white dark:bg-slate-900">Featured</option>
                <option value="asc" className="bg-white dark:bg-slate-900">Low to High</option>
                <option value="desc" className="bg-white dark:bg-slate-900">High to Low</option>
              </select>
            </div>
          </div>

          {/* Grid */}
          {sortedProducts.length === 0 ? (
            <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 animate-fade-in-up">
               <Search size={48} className="mx-auto text-slate-300 mb-4" />
               <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No products found</h3>
               <p className="text-slate-500 dark:text-slate-400 mb-6">We couldn't find any products matching "{searchQuery}".</p>
               <button onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }} className="text-red-600 font-bold hover:underline">Clear Search</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sortedProducts.map((product, idx) => (
                <div key={product.id} className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-100 dark:border-slate-800 group flex flex-col animate-fade-in-up" style={{ animationDelay: `${idx * 100}ms` }}>
                  <div className="relative h-72 overflow-hidden bg-slate-100 dark:bg-slate-800 cursor-pointer" onClick={() => setSelectedProduct(product)}>
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700 ease-in-out"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10 backdrop-blur-[2px]">
                      <button 
                        onClick={(e) => { e.stopPropagation(); setSelectedProduct(product); }}
                        className="bg-white text-slate-900 hover:text-red-600 p-4 rounded-full shadow-2xl transform hover:scale-110 transition-all duration-300 group/btn"
                      >
                        <Eye size={24} />
                        <span className="sr-only">Quick View</span>
                      </button>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/95 backdrop-blur text-slate-900 text-[10px] font-extrabold px-3 py-1.5 rounded-full shadow-sm uppercase tracking-wider">
                        {product.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-8 flex-grow flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                      <h3 
                        className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-red-700 dark:group-hover:text-red-500 transition-colors leading-tight cursor-pointer"
                        onClick={() => setSelectedProduct(product)}
                      >
                        {product.name}
                      </h3>
                      <span className="bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-3 py-1 rounded-lg font-bold text-sm tracking-tight shadow-sm">
                          ₹{product.price.toLocaleString()}
                      </span>
                    </div>
                    
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 leading-relaxed flex-grow border-b border-slate-50 dark:border-slate-800 pb-6">{product.description}</p>
                    
                    <div className="space-y-3 mb-8">
                      {product.features.slice(0, 2).map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                          <CheckCircle size={16} className="text-red-500 flex-shrink-0" /> 
                          <span className="font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <button 
                      onClick={() => addToCart(product)}
                      className="w-full bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-red-600 dark:hover:bg-red-500 hover:text-white py-3.5 rounded-xl font-bold text-sm transition-all duration-300 shadow-lg hover:shadow-red-600/30 transform active:scale-95 flex justify-center items-center gap-2"
                    >
                      <ShoppingBag size={18} /> {t.add_to_cart}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quick View Modal */}
          {selectedProduct && (
            <div 
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in-up"
              onClick={() => setSelectedProduct(null)}
            >
              <div 
                className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-6xl max-h-[95vh] overflow-y-auto flex flex-col md:flex-row animate-scale-up overflow-hidden ring-1 ring-white/20"
                onClick={e => e.stopPropagation()}
              >
                {/* Image Side (Carousel) */}
                <div className="w-full md:w-1/2 bg-slate-100 dark:bg-slate-800 relative flex flex-col justify-center">
                  <div className="relative h-80 md:h-[500px] w-full overflow-hidden group">
                     <img 
                       src={selectedProduct.images ? selectedProduct.images[currentImageIndex] : selectedProduct.image} 
                       alt={selectedProduct.name} 
                       className="w-full h-full object-cover transition-all duration-500" 
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:hidden"></div>
                     <button 
                       onClick={() => setSelectedProduct(null)}
                       className="absolute top-4 left-4 md:hidden bg-white/90 p-2 rounded-full text-slate-900 shadow-lg z-20"
                     >
                       <X size={20} />
                     </button>
                     
                     {/* Arrows */}
                     {selectedProduct.images && selectedProduct.images.length > 1 && (
                       <>
                         <button 
                           onClick={(e) => { e.stopPropagation(); prevImage(); }}
                           className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-md p-2 rounded-full text-white transition-all opacity-0 group-hover:opacity-100"
                         >
                           <ChevronLeft size={24} />
                         </button>
                         <button 
                           onClick={(e) => { e.stopPropagation(); nextImage(); }}
                           className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-md p-2 rounded-full text-white transition-all opacity-0 group-hover:opacity-100"
                         >
                           <ChevronRight size={24} />
                         </button>
                       </>
                     )}
                  </div>

                  {/* Thumbnails */}
                  {selectedProduct.images && selectedProduct.images.length > 1 && (
                     <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10 px-4 overflow-x-auto">
                        {selectedProduct.images.map((img, idx) => (
                           <button
                              key={idx}
                              onClick={() => setCurrentImageIndex(idx)}
                              className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                                 currentImageIndex === idx ? 'border-red-500 shadow-lg scale-105' : 'border-white/50 opacity-70 hover:opacity-100'
                              }`}
                           >
                              <img src={img} alt="" className="w-full h-full object-cover" />
                           </button>
                        ))}
                     </div>
                  )}
                </div>
                
                {/* Details Side */}
                <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col bg-white dark:bg-slate-900 max-h-full overflow-y-auto">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-red-600 font-bold text-xs uppercase tracking-wider bg-red-50 dark:bg-red-900/20 px-3 py-1 rounded-full">{selectedProduct.category}</span>
                    <button 
                      onClick={() => setSelectedProduct(null)}
                      className="hidden md:block text-slate-400 hover:text-slate-900 dark:hover:text-white transition bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 p-2 rounded-full"
                    >
                      <X size={20} />
                    </button>
                  </div>
                  
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white leading-tight mb-4">{selectedProduct.name}</h2>
                  
                  <div className="text-4xl font-extrabold text-slate-900 dark:text-white mb-8 flex items-baseline gap-2">
                    ₹{selectedProduct.price.toLocaleString()}
                    <span className="text-sm font-medium text-slate-400 font-normal">/ unit (est)</span>
                  </div>
                  
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-8 text-lg">
                    {selectedProduct.description}
                  </p>
                  
                  <div className="mb-10 bg-slate-50 dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                    <h4 className="font-bold text-slate-900 dark:text-white mb-4 text-xs uppercase tracking-wider flex items-center gap-2">
                      <Award size={16} className="text-red-500" /> Key Features
                    </h4>
                    <ul className="space-y-3">
                      {selectedProduct.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                          <div className="mt-1 bg-green-100 dark:bg-green-900/30 p-0.5 rounded-full">
                            <CheckCircle size={14} className="text-green-600 dark:text-green-400 flex-shrink-0" />
                          </div>
                          <span className="font-medium">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {selectedProduct.specs && (
                    <div className="mb-10">
                      <h4 className="font-bold text-slate-900 dark:text-white mb-4 text-xs uppercase tracking-wider flex items-center gap-2">
                        <Settings size={16} className="text-red-500" /> Technical Specifications
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                          {Object.entries(selectedProduct.specs).map(([key, value]) => (
                            <div key={key} className="flex flex-col pb-2 border-b border-slate-100 dark:border-slate-800 last:border-0 sm:last:border-b-0">
                                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">
                                  {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()).trim()}
                                </span>
                                <span className="text-slate-800 dark:text-slate-200 font-medium text-sm">
                                  {value}
                                </span>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="mt-auto flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }}
                      className="flex-1 bg-red-600 text-white font-bold py-4 px-6 rounded-xl hover:bg-red-700 transition-all shadow-xl shadow-red-600/30 hover:shadow-red-600/40 transform hover:-translate-y-1 flex justify-center items-center gap-2"
                    >
                      <ShoppingBag size={18} /> {t.add_to_cart}
                    </button>
                    <button 
                      onClick={() => setSelectedProduct(null)}
                      className="px-6 py-4 border-2 border-slate-100 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-bold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-200 dark:hover:border-slate-600 transition-colors"
                    >
                      {t.close_details || 'Close'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const AboutSection = () => (
    <div className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="md:w-1/2 animate-fade-in-up">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-red-100 dark:bg-red-900/20 rounded-tl-3xl -z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1565610222536-ef125c59da2c?q=80&w=1200&auto=format&fit=crop" 
                alt="Factory Floor" 
                className="rounded-3xl shadow-2xl w-full object-cover h-[500px]"
              />
              <div className="absolute -bottom-6 -right-6 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-xl max-w-xs hidden md:block">
                <p className="font-bold text-slate-900 dark:text-white text-lg mb-1">ISO 9001:2015</p>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Certified manufacturing processes ensuring top-tier quality control.</p>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 animate-fade-in-up delay-100">
            <span className="text-red-600 font-bold text-sm tracking-wider uppercase mb-2 block">Since 1995</span>
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">{COMPANY_NAME}</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
              For over two decades, we have been at the forefront of friction technology innovation in India. 
              Starting as a small workshop in Delhi, we have grown into a premier manufacturer supplying to 
              major automotive OEMs and the aftermarket sector.
            </p>
            <p className="text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
              Our state-of-the-art facility utilizes advanced mixing and molding technologies to create 
              brake linings and clutch facings that deliver exceptional performance, safety, and longevity.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="flex gap-4">
                <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-xl h-fit"><Shield className="text-red-600" size={24} /></div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Safety First</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Rigorous testing standards.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-xl h-fit"><Factory className="text-red-600" size={24} /></div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">In-House R&D</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Continuous innovation.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-xl h-fit"><Truck className="text-red-600" size={24} /></div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Nationwide</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Logistics network.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-xl h-fit"><Users className="text-red-600" size={24} /></div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Expert Support</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Technical assistance.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ContactSection = () => (
    <div className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="text-red-600 font-bold text-sm tracking-wider uppercase mb-2 block">Get In Touch</span>
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">{t.we_are_here || "We're Here to Help"}</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            Have questions about our products or need a custom quote? Our team is ready to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Contact Info Cards */}
          <div className="space-y-4 lg:col-span-1 animate-fade-in-up">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition">
               <div className="bg-red-50 dark:bg-red-900/20 w-12 h-12 rounded-full flex items-center justify-center mb-6">
                 <Phone className="text-red-600" size={24} />
               </div>
               <h3 className="font-bold text-slate-900 dark:text-white text-xl mb-2">{t.call_us}</h3>
               <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">Mon-Fri from 9am to 6pm.</p>
               <p className="font-bold text-slate-900 dark:text-white">+91 98765 43210</p>
            </div>
            
            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition">
               <div className="bg-red-50 dark:bg-red-900/20 w-12 h-12 rounded-full flex items-center justify-center mb-6">
                 <Mail className="text-red-600" size={24} />
               </div>
               <h3 className="font-bold text-slate-900 dark:text-white text-xl mb-2">{t.email_us}</h3>
               <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">We'll respond within 24 hours.</p>
               <p className="font-bold text-slate-900 dark:text-white">sales@vasusbrakes.com</p>
            </div>
            
            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition">
               <div className="bg-red-50 dark:bg-red-900/20 w-12 h-12 rounded-full flex items-center justify-center mb-6">
                 <MapPin className="text-red-600" size={24} />
               </div>
               <h3 className="font-bold text-slate-900 dark:text-white text-xl mb-2">{t.visit_us}</h3>
               <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">Headquarters & Factory.</p>
               <p className="font-bold text-slate-900 dark:text-white">123 Industrial Estate, Phase II, New Delhi</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-black/30 p-8 md:p-12 border border-slate-100 dark:border-slate-800 animate-fade-in-up delay-100">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">First Name</label>
                  <input type="text" className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Last Name</label>
                  <input type="text" className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition" placeholder="Doe" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Email Address</label>
                <input type="email" className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition" placeholder="john@company.com" />
              </div>

              <div className="space-y-2">
                 <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Department</label>
                 <select className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition">
                    <option>Sales Inquiry</option>
                    <option>Technical Support</option>
                    <option>Dealer Partnership</option>
                    <option>General Information</option>
                 </select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Message</label>
                <textarea rows={4} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition" placeholder="Tell us about your requirements..."></textarea>
              </div>
              
              <button className="w-full bg-red-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-red-600/30 hover:bg-red-700 hover:shadow-red-600/50 hover:-translate-y-1 transition-all duration-300">
                {t.send_message}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );

  const CartDrawer = () => (
    <>
      {/* Overlay */}
      {isCartOpen && (
        <div 
          className="fixed inset-0 z-[60] bg-slate-900/50 backdrop-blur-sm transition-opacity"
          onClick={() => setIsCartOpen(false)}
        />
      )}
      {/* Drawer */}
      <div 
        className={`fixed top-0 right-0 z-[70] h-full w-full sm:w-96 bg-white dark:bg-slate-900 shadow-2xl transform transition-transform duration-300 ease-in-out border-l border-slate-200 dark:border-slate-800 flex flex-col ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950">
          <div className="flex items-center gap-2">
            <ShoppingBag className="text-red-600" size={20} />
            <h2 className="font-bold text-lg text-slate-900 dark:text-white">Your Cart</h2>
            <span className="bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold px-2 py-0.5 rounded-full">{cartCount}</span>
          </div>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="text-slate-400 hover:text-slate-900 dark:hover:text-white p-1 rounded transition"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
              <ShoppingBag size={48} className="text-slate-300 dark:text-slate-600" />
              <p className="text-slate-500 dark:text-slate-400 font-medium">{t.cart_empty}</p>
              <button 
                onClick={() => { setIsCartOpen(false); setCurrentPage(PageView.PRODUCTS); }}
                className="text-red-600 font-bold text-sm hover:underline"
              >
                {t.start_shopping}
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-4 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                <div className="w-20 h-20 bg-white rounded-lg overflow-hidden flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm line-clamp-1">{item.name}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.category}</p>
                  </div>
                  <div className="flex justify-between items-end">
                    <p className="font-bold text-slate-900 dark:text-white text-sm">₹{(item.price * item.quantity).toLocaleString()}</p>
                    <div className="flex items-center gap-2 bg-white dark:bg-slate-700 rounded-lg p-1 border border-slate-200 dark:border-slate-600">
                      <button 
                        onClick={() => item.quantity > 1 ? updateQuantity(item.id, -1) : removeFromCart(item.id)}
                        className="p-1 hover:bg-slate-100 dark:hover:bg-slate-600 rounded text-slate-600 dark:text-slate-300"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-xs font-bold w-4 text-center dark:text-white">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 hover:bg-slate-100 dark:hover:bg-slate-600 rounded text-slate-600 dark:text-slate-300"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="text-slate-400 hover:text-red-500 transition self-start p-1"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-5 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
            <div className="flex justify-between items-center mb-4">
              <span className="text-slate-600 dark:text-slate-400 font-medium">Subtotal</span>
              <span className="text-xl font-bold text-slate-900 dark:text-white">₹{cartTotal.toLocaleString()}</span>
            </div>
            <button 
              onClick={() => { setIsCartOpen(false); setCurrentPage(PageView.CONTACT); }}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-red-600/20 transition-all active:scale-95"
            >
              {t.request_order}
            </button>
            <p className="text-center text-[10px] text-slate-400 mt-3">Shipping and taxes calculated at quote.</p>
          </div>
        )}
      </div>
    </>
  );

  return (
    <Layout 
      currentPage={currentPage} 
      onNavigate={setCurrentPage}
      cartCount={cartCount}
      onOpenCart={() => setIsCartOpen(true)}
      searchQuery={searchQuery}
      onSearch={handleSearch}
      currentLang={currentLang}
      onLanguageChange={setCurrentLang}
    >
      {currentPage === PageView.HOME && (
        <>
          <Hero />
          <StatsRow />
          <GallerySection />
          <TestimonialsSection />
          <FAQSection />
          <div className="bg-slate-50 dark:bg-slate-950 py-20 transition-colors duration-300">
            <div className="container mx-auto px-4 text-center">
               <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">{t.ready_to_upgrade || "Ready to upgrade?"}</h2>
               <button 
                 onClick={() => setCurrentPage(PageView.PRODUCTS)}
                 className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-full font-bold hover:bg-red-600 dark:hover:bg-red-500 dark:hover:text-white transition-all"
               >
                 {t.view_full_catalog || "View Full Catalog"}
               </button>
            </div>
          </div>
        </>
      )}
      {currentPage === PageView.PRODUCTS && <ProductList />}
      {currentPage === PageView.ABOUT && <AboutSection />}
      {currentPage === PageView.CONTACT && <ContactSection />}
      
      <CartDrawer />
      <AIChatbot />
    </Layout>
  );
};

export default App;