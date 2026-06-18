import { useState } from "react";
import { Sparkles, Menu, X, Calendar, ShieldCheck, Heart } from "lucide-react";

interface Props {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenBooking: () => void;
}

export default function Header({ activeTab, setActiveTab, onOpenBooking }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "services", label: "Treatments" },
    { id: "bridal", label: "Bridal Couture" },
    { id: "loyalty", label: "VIP Loyalty & Bundles" },
    { id: "gallery", label: "Studio Gallery" },
    { id: "reviews", label: "Reviews" },
    { id: "about", label: "Our Story" },
    { id: "contact", label: "Contact Us" }
  ];

  const handleLinkClick = (id: string) => {
    setActiveTab(id);
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FDFBF9]/85 backdrop-blur-md border-b border-[#F1EFE9] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Brand */}
          <div 
            onClick={() => handleLinkClick("home")}
            className="flex items-center gap-3.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-full bg-[#D4AF37] flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform duration-300">
              <Sparkles className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-[#1A1A1A] group-hover:text-[#D4AF37] transition-colors leading-none">
                NEETU <span className="text-[#D4AF37]">STUDIO</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#A8A29E] font-bold block mt-1 leading-none">
                Premium Doorstep Beauty
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-semibold uppercase tracking-widest text-[#78716C]">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`transition-colors relative py-2 ${
                  activeTab === link.id
                    ? "text-[#D4AF37] font-bold"
                    : "text-[#78716C] hover:text-[#D4AF37]"
                }`}
              >
                {link.label}
                {activeTab === link.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D4AF37] rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Active Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => setActiveTab("admin")}
              className={`p-2.5 rounded-full transition-all ${
                activeTab === "admin" 
                  ? "bg-[#1A1A1A] text-white" 
                  : "bg-white border border-[#F1EFE9] text-[#78716C] hover:text-[#1A1A1A] hover:bg-gray-50"
              }`}
              title="Admin Panel"
            >
              <ShieldCheck className="w-4.5 h-4.5" />
            </button>
            <button
              onClick={onOpenBooking}
              className="gold-shine-effect px-6 py-2.5 rounded-full bg-[#D4AF37] hover:bg-[#c29d2b] text-white text-xs font-bold uppercase tracking-widest transition-all shadow-xs flex items-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              Book Appointment
            </button>
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenBooking}
              className="px-4 py-2 rounded-full bg-[#D4AF37] hover:bg-[#c29d2b] text-white text-[11px] font-bold uppercase tracking-widest flex items-center gap-1"
            >
              <Calendar className="w-3.5 h-3.5" /> Book
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-[#1A1A1A] hover:text-[#D4AF37] transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isOpen && (
        <div className="lg:hidden absolute top-20 left-0 right-0 bg-[#FDFBF9] border-b border-[#F1EFE9] shadow-xl z-50 p-6 animate-fadeIn">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`text-left text-sm font-bold uppercase tracking-widest py-2 border-b border-stone-50 ${
                  activeTab === link.id
                    ? "text-[#D4AF37] pl-2 border-l-2 border-[#D4AF37]"
                    : "text-[#78716C]"
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <button
                onClick={() => handleLinkClick("admin")}
                className="w-full py-3 rounded-full bg-white hover:bg-stone-50 font-bold text-[#78716C] text-xs uppercase tracking-widest border border-[#F1EFE9] flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                Artist Admin Gateway
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
