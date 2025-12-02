import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail, MapPin, Crown, Star, ChevronDown, BookOpen, Calendar, HelpCircle, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";
import AITLogo from "@/assets/AIT.png";
import { 
  Facebook, 
  Instagram, 
  Youtube
} from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isMenuOpen && !(event.target as Element).closest('.mobile-menu')) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen]);

  type NavItem = {
    label: string;
    href: string;
    highlight?: boolean;
    icon?: React.ComponentType<{ className?: string }>;
    dropdown?: { label: string; href: string }[];
  };

  const navItems: NavItem[] = [
    { label: "Home", href: "/" },
    { 
      label: "Hajj", 
      href: "/hajj", 
      highlight: true, 
      icon: Crown,
      dropdown: [
        { label: "Hajj Packages", href: "/hajj#packages" },
        { label: "Hajj Facilities", href: "/hajj#facilities" },
        { label: "Hajj FAQ's", href: "/hajj-faq" },
        { label: "Hajj Album", href: "/hajj#album" }
      ]
    },
    { 
      label: "Umrah", 
      href: "/umrah", 
      icon: Star,
      dropdown: [
        { label: "Umrah Packages", href: "/umrah#packages" },
        { label: "Umrah Plus International Tour", href: "/umrah#international-tour" },
        { label: "Umrah FAQs", href: "/umrah#faq" },
        { label: "Umrah Query Form", href: "/umrah#query-form" }
      ]
    },
    { label: "Tickets", href: "/tickets" },
    { 
      label: "Visa", 
      href: "/VisaServices",
      dropdown: [
        { label: "Tourist Visa", href: "/VisaServices#tourist" },
        { label: "Business Visa", href: "/VisaServices#business" },
        { label: "Student Visa", href: "/student-visa" },
        { label: "Immigration", href: "/immigration" }
      ]
    },
    { label: "Tours", href: "/tours" },
    { 
      label: "Study Abroad", 
      href: "/student-visa",
      icon: GraduationCap
    },
    { label: "About", href: "/about" },
    { label: "Clients", href: "/clients" },
    { label: "Contact", href: "/contact" },
  ];

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    setActiveDropdown(null);
    // Smooth scroll to section if it's an anchor link
    if (href.includes('#')) {
      const [path, section] = href.split('#');
      if (window.location.pathname === path) {
        const element = document.getElementById(section);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  return (
    <>
      {/* Top Bar - Reduced Height */}
      <div className="text-black py-2 px-4 overflow-hidden relative bg-gradient-to-r from-yellow-500 to-yellow-400 z-[100]">
        <div className="container mx-auto flex flex-wrap justify-between items-center text-sm relative z-10">
          
          {/* Phone, Email, Blog & FAQ */}
          <div className="flex items-center space-x-4 md:space-x-6">
            <a href="tel:+923300499575" className="flex items-center space-x-2 hover:opacity-90 cursor-pointer transition-opacity">
              <Phone className="w-4 h-4 md:w-5 md:h-5 animate-pulse text-black" />
              <span className="font-semibold text-sm md:text-base text-black hidden sm:inline">
                +92 330 0499575
              </span>
              <span className="font-semibold text-sm md:text-base text-black sm:hidden">
                +92 330 0499575
              </span>
            </a>
            <a href="mailto:info@aitravelspk.com" className="flex items-center space-x-2 hover:opacity-90 cursor-pointer transition-opacity">
              <Mail className="w-4 h-4 md:w-5 md:h-5 text-black" />
              <span className="font-semibold text-sm md:text-base text-black hidden md:inline">
                info@aitravelspk.com
              </span>
              <span className="font-semibold text-sm md:text-base text-black md:hidden">
                Email Us
              </span>
            </a>
            
            {/* Divider */}
            <div className="hidden md:block w-px h-6 bg-black/20"></div>
            
            {/* Blog & FAQ Links */}
            <a href="/blog" className="flex items-center space-x-2 hover:opacity-90 cursor-pointer transition-opacity">
              <BookOpen className="w-4 h-4 md:w-5 md:h-5 text-black" />
              <span className="font-semibold text-sm md:text-base text-black hidden sm:inline">
                Blog
              </span>
            </a>
            <a href="/faq" className="flex items-center space-x-2 hover:opacity-90 cursor-pointer transition-opacity">
              <HelpCircle className="w-4 h-4 md:w-5 md:h-5 text-black" />
              <span className="font-semibold text-sm md:text-base text-black hidden sm:inline">
                FAQ
              </span>
            </a>
          </div>

          {/* Center - Hajj 2025 Registration & Book Now */}
          <div className="flex items-center space-x-4 md:space-x-6">
            {/* Hajj 2026 Registration Open */}
            <div className="flex items-center justify-center bg-gradient-to-r from-yellow-300/30 to-orange-400/30 px-4 py-2 rounded-full border border-yellow-400/50 shadow-lg">
              <span className="font-bold text-sm md:text-base text-black hidden sm:inline">
                Hajj 2026 Registration Open
              </span>
              <span className="font-bold text-sm md:text-base text-black sm:hidden">
                Hajj 2026
              </span>
            </div>
            
            {/* Elegant Book Now Button */}
            <Button 
              variant="secondary" 
              size="sm"
              className="font-bold bg-gradient-to-r from-gray-900 via-black to-gray-800 text-yellow-400 hover:from-black hover:via-gray-900 hover:to-black hover:text-yellow-300 border border-yellow-500/30 hover:border-yellow-400/50 shadow-[0_4px_15px_rgba(0,0,0,0.3)] hover:shadow-[0_6px_20px_rgba(245,158,11,0.4)] transform hover:scale-105 transition-all duration-300 relative overflow-hidden group"
              onClick={() => window.location.href = '/hajj'}
            >
              {/* Golden Shimmer Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              
              {/* Subtle Golden Glow Inner */}
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/5 to-amber-500/5 opacity-50"></div>
              
              <div className="relative z-10 flex items-center justify-center">
                <span className="text-sm font-bold tracking-wide">
                  Book Now
                </span>
              </div>
              
              {/* Golden Border Glow */}
              <div className="absolute inset-0 rounded-md border border-yellow-500/20 group-hover:border-yellow-400/40 transition-colors"></div>
            </Button>
          </div>

          {/* Social Icons */}
          <div className="flex items-center space-x-2 md:space-x-3">
            <a href="https://www.facebook.com/AlImdadTravels/" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform">
              <Facebook className="w-4 h-4 md:w-5 md:h-5 text-black hover:text-gray-700 transition-colors" />
            </a>
            <a href="https://www.instagram.com/alimdadtravels/?next=%2F" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform">
              <Instagram className="w-4 h-4 md:w-5 md:h-5 text-black hover:text-gray-700 transition-colors" />
            </a>
            <a href="https://www.youtube.com/@ALIMDADTRAVELSPVTLTD" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform">
              <Youtube className="w-4 h-4 md:w-5 md:h-5 text-black hover:text-gray-700 transition-colors" />
            </a>
            <a href="https://www.tiktok.com/@alimdadtravelspvtltd" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform">
              <svg className="w-4 h-4 md:w-5 md:h-5 text-black hover:text-gray-700 transition-colors" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={cn(
          "sticky top-0 z-[100] transition-all duration-300 text-white",
          isScrolled ? "bg-gray-900/95 backdrop-blur-md shadow-2xl border-b border-yellow-600" : "bg-gray-800/95 backdrop-blur-md shadow-md"
        )}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-14 md:h-16">
            {/* Logo & Title */}
            <a href="/" className="flex items-center space-x-3 md:space-x-4 cursor-pointer animate-fade-in group">
              <div className="w-auto h-auto animate-bounce-slow group-hover:scale-110 transition-transform">
                <img
                  src={AITLogo}
                  alt="AL IMDAD TRAVELS"
                  className="h-10 md:h-14 object-contain"
                />
              </div>
              <div>
                <h1 className="text-base md:text-xl font-bold text-white group-hover:text-yellow-300 transition-colors">
                  AL IMDAD TRAVELS
                </h1>
                <p className="text-xs italic text-yellow-400 mt-1 animate-fade-in-slow hidden md:block">
                  Where Every Journey Begins with Faith
                </p>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <div key={item.label} className="relative group">
                    <a
                      href={item.href}
                      className={cn(
                        "relative font-medium transition-all duration-300 px-2 md:px-3 py-2 rounded-lg group cursor-pointer flex items-center space-x-1",
                        item.highlight
                          ? "bg-gradient-to-r from-yellow-500 to-amber-500 text-black shadow-lg hover:shadow-xl hover:scale-105"
                          : "text-white hover:text-yellow-400"
                      )}
                      onClick={() => handleNavClick(item.href)}
                    >
                      <div className="flex items-center space-x-1">
                        {IconComponent && <IconComponent className="w-4 h-4" />}
                        <span className="text-sm md:text-base">{item.label}</span>
                        {item.dropdown && <ChevronDown className="w-3 h-3 transition-transform group-hover:rotate-180" />}
                      </div>
                      {!item.highlight && (
                        <div className="absolute bottom-0 left-1/2 w-0 h-0.5 transition-all duration-300 group-hover:w-full group-hover:left-0 bg-yellow-400"></div>
                      )}
                    </a>
                    
                    {/* Dropdown Menu */}
                    {item.dropdown && (
                      <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-2xl border border-yellow-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2 z-50">
                        <div className="py-2">
                          {item.dropdown.map((dropdownItem) => (
                            <a
                              key={dropdownItem.label}
                              href={dropdownItem.href}
                              className="block px-4 py-3 text-gray-700 hover:bg-gradient-to-r hover:from-yellow-50 hover:to-amber-50 hover:text-yellow-600 transition-all duration-200 text-sm font-medium"
                              onClick={() => handleNavClick(dropdownItem.href)}
                            >
                              {dropdownItem.label}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-gray-700 transition-colors text-white mobile-menu"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden py-3 border-t border-yellow-600 bg-gray-800/95 backdrop-blur-md text-white mobile-menu">
              <nav className="flex flex-col space-y-2">
                {navItems.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <div key={item.label}>
                      <a
                        href={item.href}
                        className={cn(
                          "font-medium py-2 px-4 rounded-lg transition-all duration-300 flex items-center justify-between",
                          item.highlight
                            ? "bg-gradient-to-r from-yellow-500 to-amber-500 text-black shadow-md"
                            : "hover:text-yellow-400 hover:bg-gray-700/50"
                        )}
                        onClick={() => handleNavClick(item.href)}
                      >
                        <div className="flex items-center space-x-2">
                          {IconComponent && <IconComponent className="w-4 h-4" />}
                          <span>{item.label}</span>
                        </div>
                        {item.dropdown && (
                          <ChevronDown 
                            className={cn(
                              "w-4 h-4 transition-transform",
                              activeDropdown === item.label ? "rotate-180" : ""
                            )}
                            onClick={(e) => {
                              e.preventDefault();
                              setActiveDropdown(activeDropdown === item.label ? null : item.label);
                            }}
                          />
                        )}
                      </a>
                      
                      {/* Mobile Dropdown */}
                      {item.dropdown && activeDropdown === item.label && (
                        <div className="ml-6 mt-2 space-y-1">
                          {item.dropdown.map((dropdownItem) => (
                            <a
                              key={dropdownItem.label}
                              href={dropdownItem.href}
                              className="block py-2 px-4 text-sm text-gray-300 hover:text-yellow-400 hover:bg-gray-700/30 rounded transition-colors"
                              onClick={() => handleNavClick(dropdownItem.href)}
                            >
                              {dropdownItem.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Animation styles */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounceSlow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }

        .animate-fade-in {
          animation: fadeIn 0.8s ease-in-out forwards;
        }

        .animate-fade-in-slow {
          animation: fadeIn 1.4s ease-in-out forwards;
        }

        .animate-bounce-slow {
          animation: bounceSlow 2s infinite;
        }
      `}</style>
    </>
  );
};

export default Header;
