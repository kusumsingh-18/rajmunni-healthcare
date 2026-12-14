import React, { useState, useMemo } from 'react';
import {
  Search,
  MessageCircle,
  X,
  Flower2,
  Info,
  ShieldCheck
} from 'lucide-react';
import { AYURVEDIC_PRODUCTS, ProductItem, CONTACT_INFO } from '../data/healthcareData';

const CATEGORY_COLORS: Record<string, string> = {
  Juices: 'from-amber-100 to-lime-50 text-[#145C43] border-amber-200',
  'Traditional Wellness': 'from-orange-100 to-amber-50 text-[#9A3412] border-orange-200',
  Tablets: 'from-emerald-100 to-teal-50 text-[#0F766E] border-emerald-200',
  Capsules: 'from-yellow-100 to-amber-50 text-[#B45309] border-yellow-200',
  Drops: 'from-rose-100 to-orange-50 text-[#BE123C] border-rose-200'
};

export const AyurvedicStore: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);

  const categories = ['All', 'Juices', 'Traditional Wellness', 'Tablets', 'Capsules', 'Drops'];

  const filteredProducts = useMemo(() => {
    return AYURVEDIC_PRODUCTS.filter((prod) => {
      const matchesCategory = selectedCategory === 'All' || prod.category === selectedCategory;
      const matchesSearch =
        prod.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prod.purpose.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prod.shortDesc.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  const buildWhatsAppHref = (prod: ProductItem) => {
    const text = `Hello Rajmunni Healthcare Ayurvedic Store, I would like to check availability and guidance for: ${prod.name} (${prod.format}).`;
    return `https://wa.me/91${CONTACT_INFO.primaryPhone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FFFBEB]/60">
      {/* 1. Hero — Signature Golden Turmeric Saffron & Herbal Jade Theme */}
      <section className="bg-gradient-to-br from-[#FEF3C7] via-[#FFF8EF] to-[#D1FAE5]/60 py-12 md:py-16 border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-amber-300 text-xs font-bold uppercase tracking-wider text-[#B45309] shadow-2xs">
              <span>RAJMUNNI HEALTHCARE</span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span className="text-[#145C43]">AYURVEDIC MEDICINE STORE</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#78350F] tracking-tight">
              Ayurvedic Medicine Store
            </h1>

            <div className="text-lg font-bold text-[#B45309]">
              Pure Herbs &bull; Safe Guidance &bull; Better Living
            </div>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Explore authentic IMC Ayurvedic products, traditional rasayanas, pure cold-pressed botanical juices, and herbal formulations. Consult with our practitioners regarding appropriate usage and availability.
            </p>

            <div className="bg-white/95 border border-amber-300 rounded-2xl p-4 text-xs text-amber-950 flex items-center gap-3 shadow-2xs">
              <Info className="w-4 h-4 text-[#B45309] shrink-0" />
              <span>
                <strong>Product Catalogue — Availability on Enquiry.</strong> Stock is managed on-site at our Matigara hospital pharmacy. Enquire directly via WhatsApp or phone.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Search & Category Filters Bar */}
      <section className="relative md:sticky md:top-[72px] z-30 bg-white/95 backdrop-blur-md border-b border-amber-200 py-3 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
            <input
              type="text"
              placeholder="Search products (e.g. Aloe, Joint, Giloy...)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full min-h-[44px] pl-9 pr-9 py-2 text-base sm:text-sm border border-amber-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#B45309] bg-white"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-2.5 w-7 h-7 flex items-center justify-center text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-[#B45309] text-white shadow-xs'
                    : 'bg-amber-50 hover:bg-amber-100 text-[#78350F] border border-amber-200'
                }`}
              >
                {cat === 'All' ? 'All Products' : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Product Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-8">
            <div className="text-xs text-slate-600">
              Showing <span className="font-bold text-slate-900 tabular-nums">{filteredProducts.length}</span> herbal products
              {selectedCategory !== 'All' && <span> in <strong>{selectedCategory}</strong></span>}
            </div>
            <div className="text-xs text-[#145C43] font-semibold">
              Dispensed from Matigara Hospital Pharmacy
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-amber-300 p-8 space-y-3">
              <Flower2 className="w-12 h-12 text-amber-300 mx-auto" />
              <h3 className="text-base font-bold text-slate-800">No products matching your search</h3>
              <p className="text-xs text-slate-500">Try adjusting your keywords or clearing the category filter.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                }}
                className="text-xs font-bold text-[#B45309] underline cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map((prod) => {
                const badgePalette =
                  CATEGORY_COLORS[prod.category] || 'from-amber-100 to-emerald-50 text-[#145C43] border-amber-200';
                return (
                  <div
                    key={prod.id}
                    className="bg-gradient-to-b from-white via-white to-[#FFFBEB]/80 rounded-3xl border border-amber-200/80 hover:border-[#B45309] p-5 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between group"
                  >
                    <div className="space-y-3">
                      <div className={`h-44 bg-gradient-to-b ${badgePalette} rounded-2xl border p-4 flex flex-col items-center justify-center text-center relative overflow-hidden`}>
                        <div className="w-12 h-12 rounded-full bg-white shadow-xs flex items-center justify-center mb-2">
                          <Flower2 className="w-6 h-6 text-[#D97706]" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider">
                          {prod.category}
                        </span>
                        <span className="text-xs font-semibold text-slate-800 mt-1 line-clamp-1">
                          {prod.format}
                        </span>
                        <div className="mt-2 text-[10px] bg-white/90 text-slate-700 px-2.5 py-0.5 rounded-md border border-amber-200">
                          Available on Enquiry
                        </div>
                      </div>

                      <div>
                        <h3 className="text-base font-bold text-slate-900 group-hover:text-[#B45309] transition-colors line-clamp-1">
                          {prod.name}
                        </h3>
                        <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                          {prod.shortDesc}
                        </p>
                      </div>

                      <div className="text-[11px] text-slate-600 bg-amber-50/70 p-2.5 rounded-xl border border-amber-100">
                        <strong className="text-[#78350F] block">General Purpose:</strong>
                        <span className="line-clamp-2">{prod.purpose}</span>
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveProduct(prod)}
                        className="text-xs font-bold text-[#78350F] hover:text-[#B45309] underline py-2 cursor-pointer"
                      >
                        Details
                      </button>

                      <a
                        href={buildWhatsAppHref(prod)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[40px] flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-semibold px-3.5 py-2 rounded-xl transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5 fill-current" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 4. Herbal Pharmacy Disclaimer */}
      <section className="py-12 bg-[#FEF3C7]/70 border-t border-amber-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 text-xs text-amber-950">
          <div className="flex items-center gap-2 font-bold text-[#78350F] text-sm">
            <ShieldCheck className="w-5 h-5 text-[#B45309] shrink-0" />
            <span>Responsible Ayurvedic &amp; Herbal Usage Advisory</span>
          </div>
          <p className="leading-relaxed">
            All herbal products, botanical juices, and IMC formulations listed in this catalogue are traditional wellness preparations. They are not intended to diagnose, treat, cure, or prevent any medical condition independently of professional clinical supervision.
          </p>
          <p className="leading-relaxed">
            Certain botanicals may interact with prescription pharmaceuticals, blood thinners, insulin, or hypertensive medications. <strong>Always consult a qualified Ayurvedic physician or medical practitioner</strong> before beginning any new supplementation, particularly if you are pregnant, nursing, elderly, or managing complex chronic illnesses.
          </p>
        </div>
      </section>

      {/* 5. Product Detail Modal */}
      {activeProduct && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveProduct(null)}
        >
          <div
            className="bg-white rounded-3xl shadow-2xl border border-amber-200 w-full max-w-lg max-h-[90dvh] overflow-y-auto overscroll-contain p-5 sm:p-6 space-y-5 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#B45309]">
                  {activeProduct.category} &middot; {activeProduct.format}
                </span>
                <h3 className="text-xl font-bold text-slate-900">{activeProduct.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProduct(null)}
                aria-label="Close product modal"
                className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-slate-700 rounded-xl cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-700">
              <div>
                <strong className="block text-slate-900 mb-0.5">Description:</strong>
                <p className="leading-relaxed text-slate-600">{activeProduct.shortDesc}</p>
              </div>

              <div>
                <strong className="block text-slate-900 mb-0.5">Traditional Purpose:</strong>
                <p className="leading-relaxed text-slate-600">{activeProduct.purpose}</p>
              </div>

              <div>
                <strong className="block text-slate-900 mb-0.5">Consultant Guidance:</strong>
                <p className="leading-relaxed text-slate-600">{activeProduct.guidance}</p>
              </div>

              <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-amber-950">
                <strong>Dispensing Notice:</strong> Available directly from the Rajmunni Healthcare pharmacy in Matigara. Our team will verify batch freshness and stock availability upon receiving your enquiry.
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveProduct(null)}
                className="min-h-[44px] px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Close
              </button>
              <a
                href={buildWhatsAppHref(activeProduct)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setActiveProduct(null)}
                className="min-h-[44px] flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20ba59] text-white px-5 py-2.5 rounded-xl text-xs font-semibold"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Enquire Availability on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
