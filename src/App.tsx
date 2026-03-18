import React, { useState, useEffect } from 'react';
import { Phone, Mail, Clock, MapPin, Zap, Droplet, Paintbrush, Snowflake, Menu, X, Facebook, Twitter, Instagram, Briefcase, Map } from 'lucide-react';

const WhatsAppIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'locations', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && element.offsetTop <= scrollPosition && element.offsetTop + element.offsetHeight > scrollPosition) {
          setActiveSection(section);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const logoUrl = "https://i.ibb.co/3yzkks9R/e6cf2a39-f1ce-40b2-99e5-13291cc80723-removalai-preview.png";

  return (
    <div className="font-sans text-gray-800 bg-white relative">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3">
              <img src={logoUrl} alt="Unique Solutions Logo" className="h-12 w-auto object-contain" />
              <div className="flex flex-col">
                <span className="text-xl font-bold leading-none text-[#1a4971]">UNIQUE</span>
                <span className="text-xs font-semibold text-gray-600 leading-tight tracking-widest">SOLUTIONS</span>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-6 items-center">
              <a href="#home" className={`font-bold text-sm transition-colors ${activeSection === 'home' ? 'text-[#1a4971] border-b-2 border-[#1a4971]' : 'text-gray-800 hover:text-[#1a4971]'}`}>Home</a>
              <a href="#about" className={`font-bold text-sm transition-colors ${activeSection === 'about' ? 'text-[#1a4971] border-b-2 border-[#1a4971]' : 'text-gray-800 hover:text-[#1a4971]'}`}>About Us</a>
              <a href="#services" className={`font-bold text-sm transition-colors ${activeSection === 'services' ? 'text-[#1a4971] border-b-2 border-[#1a4971]' : 'text-gray-800 hover:text-[#1a4971]'}`}>Services</a>
              <a href="#locations" className={`font-bold text-sm transition-colors ${activeSection === 'locations' ? 'text-[#1a4971] border-b-2 border-[#1a4971]' : 'text-gray-800 hover:text-[#1a4971]'}`}>Locations</a>
              <a href="#contact" className={`font-bold text-sm transition-colors ${activeSection === 'contact' ? 'text-[#1a4971] border-b-2 border-[#1a4971]' : 'text-gray-800 hover:text-[#1a4971]'}`}>Contact Us</a>
            </nav>

            {/* Call Now Button */}
            <div className="hidden md:flex">
              <a href="tel:8943669370" className="bg-[#1a4971] text-white px-4 py-2 rounded font-bold flex items-center gap-2 hover:bg-blue-800 transition-colors text-sm">
                <Phone size={16} fill="currentColor" />
                Call Now: 8943669370
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-800 hover:text-[#1a4971]">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t shadow-lg absolute w-full">
            <div className="px-4 pt-2 pb-4 space-y-2">
              <a href="#home" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-[#1a4971] font-bold bg-blue-50 rounded-md">Home</a>
              <a href="#about" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-gray-800 font-bold hover:bg-gray-50 rounded-md">About Us</a>
              <a href="#services" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-gray-800 font-bold hover:bg-gray-50 rounded-md">Services</a>
              <a href="#locations" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-gray-800 font-bold hover:bg-gray-50 rounded-md">Locations</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-gray-800 font-bold hover:bg-gray-50 rounded-md">Contact Us</a>
              <a href="tel:8943669370" className="block px-3 py-3 mt-4 text-white bg-[#1a4971] font-bold rounded-md flex items-center justify-center gap-2 shadow-md">
                <Phone size={18} fill="currentColor" /> 8943669370
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="bg-[#1a4971] py-12 md:py-20 lg:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <div className="flex-1 w-full text-center lg:text-left">
              <h2 className="text-[#f9c00f] font-bold text-lg md:text-xl mb-4 uppercase tracking-wide">
                YOUR TRUSTED MAINTENANCE EXPERT
              </h2>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-8 leading-tight">
                വിശ്വസനീയമായ <br className="hidden lg:block" />മെൻറനൻസ് സേവനങ്ങൾ
              </h1>
              <a href="#contact" className="inline-block bg-[#f9c00f] text-black font-bold px-8 py-4 rounded-md text-lg hover:bg-yellow-400 transition-colors shadow-lg">
                സേവനം ആവശ്യപ്പെടുക
              </a>
            </div>
            <div className="flex-1 w-full mt-10 lg:mt-0">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10">
                <img 
                  src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop" 
                  alt="Maintenance Team" 
                  className="w-full h-[300px] md:h-[400px] lg:h-[450px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-white text-center scroll-mt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-1">OUR SERVICES</h2>
          <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-12">ഞങ്ങളുടെ സേവനങ്ങൾ</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Electrical */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
              <div className="w-16 h-16 border-2 border-gray-200 rounded-lg flex items-center justify-center mb-4">
                <Zap size={32} className="text-yellow-500" strokeWidth={2} />
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">ഇലക്ട്രിക്കൽ</h4>
              <p className="text-sm text-gray-700 font-medium">ഫാൻ, ലൈറ്റ്, വയറിംഗ് അറ്റകുറ്റപ്പണികൾ.</p>
            </div>
            
            {/* Plumbing */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
              <div className="w-16 h-16 border-2 border-gray-200 rounded-lg flex items-center justify-center mb-4">
                <Droplet size={32} className="text-blue-500" strokeWidth={2} />
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">പ്ലംബിംഗ്</h4>
              <p className="text-sm text-gray-700 font-medium">പൈപ്പ് ലീക്ക്, പുതിയ ഫിറ്റിംഗുകൾ.</p>
            </div>
            
            {/* Painting */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
              <div className="w-16 h-16 border-2 border-gray-200 rounded-lg flex items-center justify-center mb-4">
                <Paintbrush size={32} className="text-orange-600" strokeWidth={2} />
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">പെയിൻ്റിംഗ്</h4>
              <p className="text-sm text-gray-700 font-medium">ഇൻ്റീരിയർ, എക്സ്റ്റീരിയർ പെയിൻ്റിംഗ്.</p>
            </div>
            
            {/* AC Services */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
              <div className="w-16 h-16 border-2 border-gray-200 rounded-lg flex items-center justify-center mb-4">
                <Snowflake size={32} className="text-cyan-500" strokeWidth={2} />
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">എസി സർവീസുകൾ</h4>
              <p className="text-sm text-gray-700 font-medium">ഇൻസ്റ്റലേഷൻ, റിപ്പയർ, മെയിൻ്റനൻസ്.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="about" className="py-12 bg-white scroll-mt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-1">WHY CHOOSE US?</h2>
            <h3 className="text-xl md:text-2xl font-bold text-gray-800">എന്തുകൊണ്ട് ഞങ്ങളെ തിരഞ്ഞെടുക്കണം?</h3>
          </div>
          
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16">
            <div className="flex items-center gap-4 text-left">
              <div className="w-12 h-12 bg-[#1a4971] text-white rounded-full flex items-center justify-center shrink-0">
                <Clock size={24} />
              </div>
              <p className="font-bold text-gray-900 text-base md:text-lg">24/7 അടിയന്തര സേവനം<br/>ലഭ്യമാണ്</p>
            </div>
            
            <div className="flex items-center gap-4 text-left">
              <div className="w-12 h-12 bg-[#1a4971] text-white rounded-full flex items-center justify-center shrink-0">
                <Briefcase size={24} />
              </div>
              <p className="font-bold text-gray-900 text-base md:text-lg">വിശ്വസനീയരും പരിചയസമ്പന്നരു<br/>മായ ടെക്നീഷ്യൻമാർ</p>
            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section id="locations" className="py-12 bg-[#f4f7fb] scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-6">
          <Map size={48} className="text-[#1a4971]" strokeWidth={1.5} />
          <div className="flex items-center gap-3">
            <MapPin size={28} className="text-[#1a4971]" fill="#1a4971" color="white" />
            <span className="text-xl md:text-2xl font-bold text-gray-900">സേവനം: തിരൂർ, കോട്ടക്കൽ, വളാഞ്ചേരി</span>
          </div>
        </div>
      </section>

      {/* Book a Service */}
      <section id="contact" className="py-16 bg-white scroll-mt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-1">BOOK A SERVICE</h2>
            <h3 className="text-xl md:text-2xl font-bold text-gray-800">ഒരു സേവനം ബുക്ക് ചെയ്യുക</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Contact Info */}
            <div className="flex flex-col space-y-8 mt-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#1a4971] text-white rounded-full flex items-center justify-center shrink-0">
                  <Phone size={20} fill="currentColor" />
                </div>
                <span className="text-xl font-bold text-gray-900">8943669370</span>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#1a4971] text-white rounded-full flex items-center justify-center shrink-0">
                  <Mail size={20} />
                </div>
                <span className="text-xl font-bold text-gray-900">uniquesolutionu@gmail.com</span>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#1a4971] text-white rounded-full flex items-center justify-center shrink-0">
                  <Clock size={20} />
                </div>
                <span className="text-xl font-bold text-gray-900">പ്രവർത്തന സമയം: 24/7</span>
              </div>
            </div>

            {/* Form */}
            <div className="bg-white">
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    placeholder="പേര്" 
                    className="w-full px-4 py-2.5 rounded border border-gray-300 focus:outline-none focus:border-[#1a4971] text-sm"
                  />
                  <input 
                    type="tel" 
                    placeholder="ഫോൺ നമ്പർ" 
                    className="w-full px-4 py-2.5 rounded border border-gray-300 focus:outline-none focus:border-[#1a4971] text-sm"
                  />
                </div>
                
                <div className="relative">
                  <select className="w-full px-4 py-2.5 rounded border border-gray-300 focus:outline-none focus:border-[#1a4971] text-sm appearance-none text-gray-600">
                    <option value="">സേവനം തിരഞ്ഞെടുക്കുക</option>
                    <option value="electrical">ഇലക്ട്രിക്കൽ</option>
                    <option value="plumbing">പ്ലംബിംഗ്</option>
                    <option value="painting">പെയിൻ്റിംഗ്</option>
                    <option value="ac">എസി സർവീസുകൾ</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>
                
                <textarea 
                  rows={4} 
                  placeholder="സന്ദേശം" 
                  className="w-full px-4 py-2.5 rounded border border-gray-300 focus:outline-none focus:border-[#1a4971] text-sm resize-none"
                ></textarea>
                
                <button 
                  type="submit" 
                  className="w-full bg-[#1a4971] text-white font-bold py-3 rounded hover:bg-blue-800 transition-colors"
                >
                  സമർപ്പിക്കുക
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a4971] text-white py-10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {/* Logo */}
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <img src={logoUrl} alt="Unique Solutions Logo" className="h-12 w-auto object-contain bg-white rounded-full p-1" />
              <div className="flex flex-col">
                <span className="text-xl font-bold leading-none">UNIQUE</span>
                <span className="text-xs font-semibold text-blue-200 leading-tight tracking-widest">SOLUTIONS</span>
              </div>
            </div>

            {/* Links */}
            <div className="flex flex-col items-center space-y-2">
              <a href="#home" className="text-sm text-blue-100 hover:text-white transition-colors">Home</a>
              <a href="#about" className="text-sm text-blue-100 hover:text-white transition-colors">About Us</a>
              <a href="#services" className="text-sm text-blue-100 hover:text-white transition-colors">Services</a>
              <a href="#contact" className="text-sm text-blue-100 hover:text-white transition-colors">Contact Us</a>
            </div>

            {/* Social & Copyright */}
            <div className="flex flex-col items-center md:items-end space-y-4">
              <div className="flex space-x-4">
                <a href="https://wa.me/918943669370" className="text-white hover:text-blue-200 transition-colors">
                  <WhatsAppIcon className="w-6 h-6" />
                </a>
                <a href="#" className="text-white hover:text-blue-200 transition-colors">
                  <Facebook size={24} />
                </a>
              </div>
              <p className="text-xs text-blue-200 text-center md:text-right">
                &copy; 2024 Unique Solutions.<br/>All Rights Reserved.
              </p>
            </div>
          </div>
        </div>
        {/* Decorative star in footer */}
        <div className="absolute -bottom-10 -right-10 text-white/10">
          <svg width="150" height="150" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
          </svg>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/918943669370" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 hover:bg-[#20ba56] transition-all duration-300 flex items-center justify-center group"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon className="w-8 h-8" />
        <span className="absolute right-full mr-4 bg-white text-gray-800 px-3 py-1.5 rounded-lg shadow-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
          Chat with us!
        </span>
      </a>
    </div>
  );
}
