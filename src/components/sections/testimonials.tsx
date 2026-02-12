import React from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const testimonials = [
  {
    logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/icons/68ecbfd7e2900dd4da7cee39_1672502964100-1.jpeg",
    brandName: "text.cortex",
    quote: "As Google prioritizes localized content more aggressively, we needed a solution that would help us rank higher, easier and faster in international markets. It's so simple with Weglot.",
    author: "Baris Sen",
    role: "Head of Growth",
    avatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/icons/68ecbfd7e2900dd4da7cee39_1672502964100-1.jpeg",
    bgColor: "bg-[#f2e2ff]",
    borderColor: "border-transparent",
  },
  {
    logo: null,
    brandName: "THE BRADERY",
    quote: "The biggest win for us is the time we've saved. It takes us about ten minutes twice a week to double-check everything is running how we want it. Everything else is done by Weglot.",
    author: "Adèle Aubry",
    role: "Ecommerce Manager at The Bradery",
    avatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/icons/68ecbfd7e2900dd4da7cee39_1672502964100-1.jpeg", // Using fallback from assets
    bgColor: "bg-white",
    borderColor: "border-[#13144d]",
    logoText: "BRADERY"
  },
  {
    logo: null,
    brandName: "REVIEWS.io",
    quote: "We needed a product that dramatically increased the speed of website translation. Our clunky manual coding approach was time-consuming, but with Weglot, it's fast and effortless.",
    author: "Rich Ball",
    role: "Marketing Manager, REVIEWS.io",
    avatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/icons/68ecbfd7e2900dd4da7cee39_1672502964100-1.jpeg", // Using fallback from assets
    bgColor: "bg-[#d6f0ff]",
    borderColor: "border-transparent",
    logoText: "REVIEWS.io"
  }
];

const badges = [
  { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/svgs/6821f6f97d766012eb8e0fd6_Best_20Usability_20Weglot-24.svg", alt: "Best Usability" },
  { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/svgs/6821f715719b4bc718bd7dbc_Best_20Support_20Weglot-25.svg", alt: "Best Support" },
  { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/svgs/6821f742470663513e99c4bb_High_20Performer_20Weglot-26.svg", alt: "High Performer" },
];

export default function Testimonials() {
  return (
    <section className="bg-[#f9fafb] section-padding overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* Left Content */}
          <div className="lg:col-span-5">
            <h2 className="text-[48px] font-bold leading-[1.1] text-[#13144d] mb-6">
              Businesses like yours recommend Weglot
            </h2>
            <p className="text-[18px] text-[#13144d] opacity-90 mb-10 max-w-[440px]">
              Weglot&apos;s impact speaks for itself with customers reporting more than a 400% traffic and a 20% conversion rate increase!
            </p>
            
            <div className="flex gap-4 mb-20">
              {badges.map((badge, idx) => (
                <div key={idx} className="w-[64px] h-[80px] relative">
                  <Image 
                    src={badge.src} 
                    alt={badge.alt} 
                    fill 
                    className="object-contain"
                  />
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              <button className="w-12 h-12 rounded-full border border-[#13144d] flex items-center justify-center hover:bg-[#13144d] hover:text-white transition-colors">
                <ArrowLeft size={20} />
              </button>
              <button className="w-12 h-12 rounded-full border border-[#13144d] flex items-center justify-center hover:bg-[#13144d] hover:text-white transition-colors">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

          {/* Right Cards */}
          <div className="lg:col-span-7">
            <div className="flex flex-col md:flex-row gap-6">
              {testimonials.map((testimonial, idx) => (
                <div 
                  key={idx} 
                  className={`${testimonial.bgColor} ${testimonial.borderColor} border rounded-[12px] p-8 flex flex-col justify-between card-shadow transition-transform hover:-translate-y-1 min-h-[460px] flex-1`}
                >
                  <div>
                    <div className="mb-8 flex items-center">
                      {testimonial.logo ? (
                        <div className="flex items-center gap-2">
                          <Image 
                            src={testimonial.logo} 
                            alt={testimonial.brandName} 
                            width={24} 
                            height={24} 
                            className="rounded-full"
                          />
                          <span className="font-bold text-[#13144d] text-lg">{testimonial.brandName}</span>
                        </div>
                      ) : (
                        <span className="font-bold text-[#13144d] text-lg tracking-tight">
                          {testimonial.logoText}
                        </span>
                      )}
                    </div>
                    <blockquote className="text-[18px] leading-[1.5] text-[#13144d] font-medium mb-8 italic">
                      “{testimonial.quote}”
                    </blockquote>
                  </div>
                  
                  <div className="flex items-center gap-4 border-t border-black/10 pt-6">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden">
                      <Image 
                        src={testimonial.avatar} 
                        alt={testimonial.author} 
                        fill 
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-bold text-[#13144d] text-[16px]">{testimonial.author}</div>
                      <div className="text-[14px] text-[#13144d] opacity-70 leading-tight">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}