import { Sparkles, Phone, Mail, Clock, MapPin, Heart, Instagram } from "lucide-react";

interface Props {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: Props) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1A1A] text-[#dfd9d5] border-t border-[#F1EFE9] mt-20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Brand column */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#D4AF37] flex items-center justify-center text-white">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-serif text-xl font-bold tracking-tight text-white block">
                NEETU NAILS
              </span>
              <span className="text-[10px] font-semibold tracking-widest text-[#D4AF37] block uppercase font-sans -mt-1">
                & LASHES STUDIO
              </span>
            </div>
          </div>
          <p className="text-[#A8A29E] text-xs leading-relaxed">
            Delivering high-end boutique nails and lash extensions directly to your doorstep. Proudly elevating bridal beauty and lifestyle elegance across Uttarakhand regions.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#D4AF37] text-stone-300 hover:text-white flex items-center justify-center transition-all shadow-xs"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Operating Hours */}
        <div className="space-y-4">
          <h4 className="font-serif text-lg font-bold text-white border-b border-white/10 pb-2 flex items-center gap-2">
            <Clock className="w-4.5 h-4.5 text-[#D4AF37]" />
            Studio Hours
          </h4>
          <ul className="space-y-2 text-[#A8A29E] text-xs font-sans">
            <li className="flex justify-between"><span>Monday - Saturday:</span> <span className="font-semibold text-white">09:30 AM - 08:00 PM</span></li>
            <li className="flex justify-between"><span>Sunday:</span> <span className="font-semibold text-white">10:00 AM - 06:00 PM</span></li>
            <li className="text-[#D4AF37] pt-1 italic text-[11px]">Prior booking required for home salon sessions.</li>
          </ul>
        </div>

        {/* Contact info */}
        <div className="space-y-4">
          <h4 className="font-serif text-lg font-bold text-white border-b border-white/10 pb-2 flex items-center gap-2">
            <Phone className="w-4.5 h-4.5 text-[#D4AF37]" />
            Direct Helpdesk
          </h4>
          <ul className="space-y-3 text-[#A8A29E] text-xs">
            <li className="flex items-start gap-2.5">
              <Phone className="w-4.5 h-4.5 text-[#D4AF37] shrink-0 mt-0.5" />
              <div>
                <a href="tel:+916396766025" className="font-bold text-white hover:text-[#D4AF37] block transition-colors">
                  +91 63967 66025
                </a>
                <span className="text-[10px] text-stone-500 block">Tap to call/consult</span>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="w-4.5 h-4.5 text-[#D4AF37] shrink-0 mt-0.5" />
              <div>
                <span className="text-white block font-medium">booking@neetustudio.com</span>
                <span className="text-[10px] text-[#A8A29E] block">Inquiries & partnerships</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Serving locations */}
        <div className="space-y-4">
          <h4 className="font-serif text-lg font-bold text-white border-b border-white/10 pb-2 flex items-center gap-2">
            <MapPin className="w-4.5 h-4.5 text-[#D4AF37]" />
             Uttarakhand Hubs
          </h4>
          <p className="text-xs text-[#A8A29E] leading-relaxed">
            Delivering door-step luxury beauty services directly in:
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {["Rishikesh", "Dehradun", "Haridwar", "Tapovan", "Rajpur Road", "Kankhal"].map((ct) => (
              <span key={ct} className="bg-white/5 text-[#dfd9d5] border border-white/10 px-2 py-0.5 rounded-full text-[10px] font-semibold whitespace-nowrap">
                {ct}
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* Under line credits */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-white/10 text-stone-500 text-xs flex flex-col md:flex-row justify-between items-center gap-4 text-center">
        <p className="font-sans">
          &copy; {currentYear} <strong>NEETU NAILS AND LASHES STUDIO</strong>. Created in India.
        </p>
        <p className="flex items-center gap-1 justify-center">
          Premium Doorstep Beauty Studio
        </p>
        <div className="flex gap-4 text-[10px] uppercase tracking-widest font-bold">
          <button onClick={() => setActiveTab("services")} className="hover:text-[#D4AF37] transition-colors">Treatments</button>
          <button onClick={() => setActiveTab("contact")} className="hover:text-[#D4AF37] transition-colors">Appointments</button>
          <button onClick={() => setActiveTab("admin")} className="hover:text-[#D4AF37] transition-colors">Admin Gateway</button>
        </div>
      </div>
    </footer>
  );
}
