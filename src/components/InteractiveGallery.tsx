import React, { useState } from "react";
import { GALLERY_ITEMS } from "../data";
import { GalleryItem } from "../types";
import { X, ZoomIn, Heart, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function InteractiveGallery() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [likedItems, setLikedItems] = useState<string[]>([]);

  const categories = [
    { id: "all", label: "All Masterpieces" },
    { id: "nail-art", label: "Bespoke Nail Art" },
    { id: "bridal-nails", label: "Royal Bridal Nails" },
    { id: "lash-extensions", label: "Couture Lashes" },
    { id: "transformations", label: "Transformations" }
  ];

  const filteredItems = activeTab === "all" 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === activeTab);

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (likedItems.includes(id)) {
      setLikedItems(likedItems.filter(item => item !== id));
    } else {
      setLikedItems([...likedItems, id]);
    }
  };

  return (
    <div className="w-full">
      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveTab(cat.id)}
            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 border ${
              activeTab === cat.id
                ? "bg-[#D4AF37] text-white border-[#D4AF37] shadow-xs"
                : "bg-white text-[#78716C] border-[#F1EFE9] hover:border-[#D4AF37]/50 hover:bg-gray-50"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid Portfolio */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => {
            const isLiked = likedItems.includes(item.id);
            return (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="group relative bg-white rounded-[24px] overflow-hidden shadow-xs border border-[#F1EFE9] hover:border-[#D4AF37]/50 hover:shadow-md transition-all duration-300 cursor-pointer"
              >
                {/* Image Wrap */}
                <div className="relative aspect-square overflow-hidden bg-stone-100">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle Shimmer overlay on group hover */}
                  <div className="absolute inset-0 bg-linear-to-t from-[#1A1A1A]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                    <span className="text-white font-serif text-lg font-bold">{item.title}</span>
                    <span className="text-[#D4AF37] text-xs mt-1 uppercase tracking-wider font-bold">{item.category.replace("-", " ")}</span>
                  </div>

                  {/* Actions on Cover */}
                  <div className="absolute top-3 right-3 flex gap-2">
                    <button
                      onClick={(e) => toggleLike(item.id, e)}
                      className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 ${
                        isLiked 
                          ? "bg-red-500/90 text-white" 
                          : "bg-white/80 text-stone-700 hover:bg-white hover:text-red-500"
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} />
                    </button>
                    <div className="w-9 h-9 rounded-full bg-white/80 backdrop-blur-md text-[#1A1A1A] hover:bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Visible Info */}
                <div className="p-5 border-t border-[#F1EFE9]">
                  <div className="flex justify-between items-start">
                    <div>
                      <h5 className="font-serif font-bold text-[#1A1A1A] group-hover:text-[#D4AF37] transition-colors duration-300 h-6 truncate">{item.title}</h5>
                      <p className="text-[#78716C] text-xs mt-0.5 line-clamp-1">{item.description}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Elegant Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-stone-950/80 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white rounded-[32px] overflow-hidden shadow-2xl max-w-xl w-full border border-[#F1EFE9] z-10 animate-scaleUp"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#1A1A1A] shadow-md flex items-center justify-center transition-transform hover:scale-110"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Large Image Aspect */}
              <div className="relative aspect-[4/3] bg-stone-100 overflow-hidden">
                <img
                  src={selectedItem.imageUrl}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-[#D4AF37] text-white text-[10px] uppercase font-bold tracking-widest px-4 py-1.5 rounded-full border border-[#D4AF37]/40">
                  {selectedItem.category.toUpperCase().replace("-", " ")}
                </div>
              </div>

              {/* Box Details */}
              <div className="p-8">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                  <span className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase">Premium Service Design</span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#1A1A1A] leading-tight">{selectedItem.title}</h3>
                <p className="text-[#78716C] mt-2 text-sm leading-relaxed">{selectedItem.description}</p>

                <div className="mt-6 flex justify-between items-center bg-[#FFF0F3] p-4 rounded-[20px] border border-[#FFE4E9]">
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={(e) => toggleLike(selectedItem.id, e)} 
                      className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                        likedItems.includes(selectedItem.id) 
                          ? "bg-red-500 text-white" 
                          : "bg-white text-stone-700 hover:text-red-500 border border-stone-200"
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${likedItems.includes(selectedItem.id) ? "fill-current" : ""}`} /> 
                      {likedItems.includes(selectedItem.id) ? "Liked by you" : "Love this design"}
                    </button>
                  </div>
                  <span className="text-xs text-[#E11D48] font-bold">Rishikesh • Dehradun • Haridwar</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
