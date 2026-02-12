import React from 'react';
import Image from 'next/image';
import { Star } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-white pt-[112px] pb-[80px] lg:pt-[128px]">
      <div className="container mx-auto px-6 max-w-[1280px]">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-[80px]">
          {/* Left Content */}
          <div className="flex-1 max-w-[620px]">
            <h1 className="text-[48px] md:text-[64px] font-bold leading-[1.1] tracking-[-0.02em] text-[#13144d] mb-6">
              The easiest way to translate a website
            </h1>
            <p className="text-[18px] md:text-[20px] leading-[1.6] text-[#13144d] opacity-90 mb-10">
              Translate your website instantly with AI, refine with human edits, and go live in multiple languages. It&apos;s mind-blowingly simple!
            </p>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8">
              <a 
                href="/get-started" 
                className="bg-[#4b36cc] hover:bg-[#3b2ab0] text-white px-8 py-4 rounded-[8px] text-[16px] font-bold transition-all duration-200"
              >
                Get started for free
              </a>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5 text-[14px] font-medium text-[#13144d]">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M11.6667 3.5L5.25 9.91667L2.33333 7" stroke="#4b36cc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Works with any website
                  </span>
                  <span className="flex items-center gap-1.5 text-[14px] font-medium text-[#13144d]">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M11.6667 3.5L5.25 9.91667L2.33333 7" stroke="#4b36cc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Free plan available
                  </span>
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-x-12 gap-y-6 pt-4">
              <div className="flex flex-col">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[24px] font-bold text-[#13144d]">4.8</span>
                </div>
                <div className="flex gap-0.5 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#f72a85] text-[#f72a85]" />
                  ))}
                </div>
                <span className="text-[14px] font-medium text-[#6b7280]">G2 Reviews</span>
              </div>

              <div className="w-[1px] h-12 bg-[#e5e7eb] hidden sm:block"></div>

              <div className="flex flex-col">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[24px] font-bold text-[#13144d]">4.9</span>
                </div>
                <div className="flex gap-0.5 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#f72a85] text-[#f72a85]" />
                  ))}
                </div>
                <span className="text-[14px] font-medium text-[#6b7280]">WordPress Plugin Directory</span>
              </div>

              <div className="w-[1px] h-12 bg-[#e5e7eb] hidden sm:block"></div>

              <div className="flex flex-col">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[24px] font-bold text-[#13144d]">4.9</span>
                </div>
                <div className="flex gap-0.5 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#f72a85] text-[#f72a85]" />
                  ))}
                </div>
                <span className="text-[14px] font-medium text-[#6b7280]">Trustpilot</span>
              </div>
            </div>
          </div>

          {/* Right Illustrative Screenshot */}
          <div className="flex-1 relative w-full lg:w-auto mt-12 lg:mt-0">
            <div className="relative z-10 rounded-[12px] overflow-hidden card-shadow bg-white transform lg:translate-x-10">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/images/67ab283885743a012161b76a_product1_20weglot-13.avif"
                alt="Weglot Product Interface"
                width={800}
                height={600}
                className="w-full h-auto object-cover"
                priority
              />
            </div>
            {/* Background Glows */}
            <div className="absolute -top-[10%] -right-[10%] w-[120%] h-[120%] bg-radial from-[#f2e2ff] to-transparent opacity-40 blur-3xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;