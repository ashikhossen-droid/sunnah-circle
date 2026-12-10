import React, { useState } from 'react';
import { 
  ShieldCheck, MapPin, Store, X, CheckCircle2, PhoneCall, Mail
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { PORTAL_URLS } from '../services/api';
import SunnahLogo from './SunnahLogo';

const INFO_TOPICS = {
  halal: {
    title: '১০০% খাঁটি ও হালাল পণ্যের নিশ্চয়তা',
    body: 'সুন্নাহ সার্কেলের প্রতিটি মার্চেন্ট স্টোর ও পণ্য কড়াভাবে যাচাইকৃত। মদিনার আজওয়া খেজুর, সুন্দরবনের প্রাকৃতিক মধু, অ্যালকোহলমুক্ত এরাবিয়ান আতর এবং স্মার্ট ইসলামিক টেক গ্যাজেট সরাসরি উৎপাদক ও অনুমোদিত আমদানিকারক থেকে সংগ্রহ করা হয়।'
  },
  return: {
    title: '১৪ দিনের সহজ রিটার্ন ও রিফান্ড পলিসি',
    body: 'ডেলিভারির সময় পণ্যে কোনো ত্রুটি বা অমিল থাকলে রাইডারের সামনেই সাথে সাথে ফেরত দেওয়া যাবে। এছাড়াও অব্যবহৃত ও মূল প্যাকেজিং অক্ষত থাকলে ১৪ দিনের মধ্যে সহজ এক্সচেঞ্জ বা ১০০% ক্যাশ রিফান্ড সুবিধা প্রযোজ্য।'
  },
  contact: {
    title: 'কাস্টমার কেয়ার হেল্পলাইন (২৪/৭)',
    body: 'যেকোনো অর্ডার, ডেলিভারি বা টেক গ্যাজেট সেটআপ সংক্রান্ত সহায়তার জন্য কল করুন: +৮৮০ ১৭০০-০০০০০০ অথবা ইমেইল করুন: support@sunnahcircle.com (সকাল ৯টা – রাত ১১টা)।'
  },
  merchant: {
    title: 'হালাল মার্চেন্ট রেজিস্ট্রেশন ও সেলিং গাইড',
    body: `আপনার নিজস্ব হালাল খাদ্য, আতর, ইসলামিক বই, সুন্নাহ পোশাক বা ইসলামিক স্মার্ট টেক পণ্য বিক্রি করতে ভিজিট করুন Sunnah Circle Seller Center (${PORTAL_URLS.vendor})। মাত্র ৮–১০% ন্যূনতম প্ল্যাটফর্ম কমিশনে দেশব্যাপী গ্রাহকদের কাছে পৌঁছান।`
  }
};

export default function Footer() {
  const { setIsTrackingOpen, setSelectedCategory } = useShop();
  const [activeTopic, setActiveTopic] = useState(null);

  return (
    <footer className="bg-[#064E3B] text-emerald-100 text-xs mt-12 border-t border-emerald-900">
      {/* Upper Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Col 1: About Sunnah Circle */}
        <div>
          <div className="mb-4">
            <SunnahLogo size="lg" light={true} />
          </div>
          <p className="text-emerald-200/90 text-xs leading-relaxed mb-4">
            বাংলাদেশের শীর্ষস্থানীয় হালাল, সুন্নাহ লাইফস্টাইল ও ইসলামিক স্মার্ট টেক মাল্টিভেন্ডর মার্কেটপ্লেস। মদিনার খাঁটি আজওয়া খেজুর, প্রাকৃতিক মধু, আতর ও আধুনিক ইসলামিক গ্যাজেটের বিশ্বস্ত ঠিকানা।
          </p>
          <div className="flex items-center gap-2 text-emerald-300">
            <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <span>সুন্নাহ সার্কেল টাওয়ার, গুলশান-২, ঢাকা-১২১২</span>
          </div>
        </div>

        {/* Col 2: Customer Care */}
        <div>
          <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
            গ্রাহক সেবা (Customer Support)
          </h4>
          <ul className="space-y-2 text-emerald-200/85">
            <li>
              <button onClick={() => setActiveTopic('halal')} className="hover:text-amber-300 transition-colors text-left">
                হালাল ও খাঁটি পণ্যের নিশ্চয়তা
              </button>
            </li>
            <li>
              <button onClick={() => setIsTrackingOpen(true)} className="hover:text-amber-300 transition-colors text-left">
                লাইভ অর্ডার ও ডেলিভারি ট্র্যাকিং
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTopic('return')} className="hover:text-amber-300 transition-colors text-left">
                ১৪ দিনের সহজ রিটার্ন ও রিফান্ড
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTopic('contact')} className="hover:text-amber-300 transition-colors text-left">
                কাস্টমার কেয়ার হেল্পলাইন (২৪/৭)
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Quick Portals for Vendors & Admins */}
        <div>
          <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
            মার্কেটপ্লেস ও পার্টনারশিপ
          </h4>
          <ul className="space-y-2.5 text-emerald-200/85">
            <li>
              <a 
                href={PORTAL_URLS.vendor} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-2 text-amber-300 hover:text-amber-200 font-bold"
              >
                <Store className="w-4 h-4" />
                <span>সুন্নাহ সার্কেল সেলার সেন্টার (Vendor Portal)</span>
              </a>
            </li>
            <li>
              <a 
                href={PORTAL_URLS.admin} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-2 text-emerald-300 hover:text-white font-semibold"
              >
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>সুপার অ্যাডমিন কন্ট্রোল টাওয়ার</span>
              </a>
            </li>
            <li>
              <button
                onClick={() => {
                  setSelectedCategory('cat-gadgets');
                  const el = document.getElementById('sunnah-tech-showcase') || document.getElementById('all-products-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="hover:text-amber-300 transition-colors text-left"
              >
                সুন্নাহ টেক ও স্মার্ট গ্যাজেট হাব
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTopic('merchant')} className="hover:text-amber-300 transition-colors text-left">
                হালাল মার্চেন্ট রেজিস্ট্রেশন গাইড
              </button>
            </li>
          </ul>
        </div>

        {/* Col 4: Payment Partners */}
        <div>
          <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
            নিরাপদ পেমেন্ট পার্টনার
          </h4>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="px-2.5 py-1 bg-emerald-900 rounded-lg text-white font-bold border border-emerald-700">bKash</span>
            <span className="px-2.5 py-1 bg-emerald-900 rounded-lg text-white font-bold border border-emerald-700">Nagad</span>
            <span className="px-2.5 py-1 bg-emerald-900 rounded-lg text-white font-bold border border-emerald-700">VISA / MC</span>
            <span className="px-2.5 py-1 bg-emerald-900 rounded-lg text-amber-300 font-bold border border-emerald-700">ক্যাশ অন ডেলিভারি</span>
          </div>
          <p className="text-[11px] text-emerald-300/80 leading-relaxed">
            ১২৮-বিট এসএসএল (SSL) এনক্রিপশন ও সম্পূর্ণ নিরাপদ হালাল ট্রানজাকশন নিরাপত্তা।
          </p>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-emerald-900/90 py-6 px-4 text-center text-xs text-emerald-300/60">
        <p>
          © 2026 Sunnah Circle (সুন্নাহ সার্কেল). All Rights Reserved. Authentic Islamic Lifestyle & Tech Marketplace.
        </p>
      </div>

      {/* Policy & Help Modal */}
      {activeTopic && INFO_TOPICS[activeTopic] && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveTopic(null)}
        >
          <div
            className="bg-white text-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-emerald-100 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="text-base font-black text-slate-900">
                  {INFO_TOPICS[activeTopic].title}
                </h3>
              </div>
              <button
                onClick={() => setActiveTopic(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {INFO_TOPICS[activeTopic].body}
            </p>
            <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px] text-emerald-700 font-bold">
              <span className="flex items-center gap-1"><PhoneCall className="w-3.5 h-3.5" /> +৮৮০ ১৭০০-০০০০০০</span>
              <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> support@sunnahcircle.com</span>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
