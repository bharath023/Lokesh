import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  MapPin,
  ShoppingBag,
  ShieldCheck,
  Store,
} from 'lucide-react';
import type { SiteLang } from '../data/siteContent';

interface Props {
  lang: SiteLang;
  onBack: () => void;
  onOpenWaitlist: (role?: string) => void;
}

const SAMPLE_PRODUCTS = [
  {
    id: 'p1',
    name: 'Natural Indigo Handloom Cotton Stole',
    price: 950,
    tag: 'GI Craft • Local Pickup / Courier (Phase 2)',
    origin: 'Channapatna, Karnataka, India',
  },
  {
    id: 'p2',
    name: 'Terracotta Hand-Thrown Water Matka (Set of 2)',
    price: 680,
    tag: 'Artisan Direct • Zero Middlemen',
    origin: 'Ramanagara, Karnataka, India',
  },
  {
    id: 'p3',
    name: 'Handwoven Organic Cotton Table Runner',
    price: 1240,
    tag: 'Women SHG Collective',
    origin: 'Channapatna, Karnataka, India',
  },
];

export const SellerTemplatePage: React.FC<Props> = ({ lang, onBack, onOpenWaitlist }) => {
  const [addedItem, setAddedItem] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-[#FBF8F2] pt-24 pb-20 px-4 sm:px-6 motif-handloom">
      <div className="mx-auto max-w-6xl">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E2A5A] hover:text-[#C85A32] mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {lang === 'hi' ? 'मुख्य पृष्ठ पर लौटें' : 'Back to Sevagraha Home'}
        </button>

        <div className="mb-6 rounded-xl bg-[#C85A32]/12 border border-[#C85A32]/35 px-4 py-2.5 text-xs font-medium text-[#1E2A5A]">
          <strong>Seller Storefront Template (Illustrative Pre-Launch Sample):</strong> Shows how local artisans, farmers, FPOs &amp; women’s self-help groups sell directly on Lokartha.
        </div>

        {/* Storefront Banner */}
        <div className="ivory-card rounded-3xl overflow-hidden mb-8 grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <img
              src={`${import.meta.env.BASE_URL}images/lokartha-artisan.jpg`}
              alt="Master weaver and woman potter in sunlit craft workshop"
              className="w-full h-full min-h-[280px] object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C85A32]/12 text-[#C85A32] text-xs font-bold">
                  <Store className="w-3.5 h-3.5" />
                  Lokartha Verified Artisan SHG (Sample)
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F2A900]/20 text-[#1E2A5A] text-xs font-bold">
                  <Award className="w-3.5 h-3.5 text-[#C85A32]" />
                  Sevagraha Certified Tier
                </span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E2A5A] mb-2">
                Kaveri Women Handloom &amp; Pottery Collective
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                18 rural women artisans crafting natural-dyed handloom textiles and traditional
                terracotta cookware. Every purchase settles directly via RBI-authorised payment
                aggregator split settlement with transparent pricing inclusive of GST.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#1E2A5A]/10 text-xs">
              <div className="flex items-center gap-2 text-[#1E2A5A] font-tech">
                <MapPin className="w-4 h-4 text-[#C85A32]" />
                DIGIPIN4: 4PJ-MM7-C8KK • Channapatna Cluster
              </div>
              <div className="flex items-center gap-1.5 text-[#2E8B57] font-semibold">
                <ShieldCheck className="w-4 h-4" />
                Country of Origin: India • Direct Seller Invoice
              </div>
            </div>
          </div>
        </div>

        {/* Product Listings Grid */}
        <h2 className="font-display text-2xl font-bold text-[#1E2A5A] mb-4">
          Crafted Offerings (Illustrative Catalogue)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {SAMPLE_PRODUCTS.map((p) => (
            <div key={p.id} className="ivory-card rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <span className="inline-block text-[11px] font-semibold text-[#C85A32] bg-[#C85A32]/10 px-2.5 py-1 rounded-full mb-3">
                  {p.tag}
                </span>
                <h3 className="font-display text-lg font-bold text-[#1E2A5A] mb-2">{p.name}</h3>
                <p className="text-xs text-slate-500 mb-4">Origin: {p.origin}</p>
              </div>
              <div>
                <div className="flex items-baseline justify-between mb-4">
                  <span className="font-display text-2xl font-extrabold text-[#1E2A5A]">
                    &#8377;{p.price}
                  </span>
                  <span className="text-[11px] text-slate-500">Incl. GST • Direct Settlement</span>
                </div>
                <button
                  type="button"
                  onClick={() => setAddedItem(p.name)}
                  className="magnetic-btn w-full py-3 rounded-xl bg-[#C85A32] text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  {addedItem === p.name ? 'Preview Order Selected!' : 'Preview Buy Direct'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {addedItem && (
          <div className="mb-8 p-4 rounded-2xl bg-[#2E8B57]/10 border border-[#2E8B57]/30 text-sm text-[#1E2A5A] flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#2E8B57] shrink-0" />
            <span>
              <strong>Lokartha Checkout Preview:</strong> Selected <em>{addedItem}</em>. In the live
              platform, payment splits transparently between the seller and published category fee,
              with zero inventory held by Sevagraha.
            </span>
          </div>
        )}

        <div className="rounded-3xl bg-[#1E2A5A] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-bold mb-1">
              Are You an Artisan, Farmer, FPO, or Local Service Provider?
            </h3>
            <p className="text-xs sm:text-sm text-slate-200">
              Reach nearby conscious buyers via LOKATION without losing margins to middlemen.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenWaitlist('Local Seller / Artisan / Farmer / SHG (Lokartha)')}
            className="magnetic-btn px-5 py-3 rounded-xl bg-[#F2A900] text-[#151D3B] text-xs font-bold shrink-0 cursor-pointer"
          >
            Register as Lokartha Seller
          </button>
        </div>
      </div>
    </main>
  );
};
