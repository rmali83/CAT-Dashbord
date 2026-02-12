import React from 'react';
import Image from 'next/image';

const Resources = () => {
  return (
    <section className="bg-white py-[112px]">
      <div className="container mx-auto px-6 max-w-[1280px]">
        {/* Header Section */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-[#13144d] text-[48px] font-bold leading-[1.1] tracking-[-0.02em] max-w-[800px] mx-auto">
            Learn the best practices to thrive with your multilingual website
          </h2>
          <p className="text-[#13144d] text-[18px] opacity-90 max-w-[700px] mx-auto">
            Improve your skills and find the key information you need to grow your business globally from our vast collection of resources.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-12 gap-6">
          
          {/* Top Row: AI Prompts (Left), Case Study (Middle), SEO Guide (Right) */}
          
          {/* AI Prompts Card */}
          <div className="col-span-12 lg:col-span-3 bg-[#f2e2ff] rounded-[24px] p-8 flex flex-col relative overflow-hidden h-full">
            <span className="absolute top-6 right-6 bg-white text-[#13144d] text-[14px] font-medium px-3 py-1 rounded-sm uppercase tracking-wider">
              Tool
            </span>
            <div className="mb-8 mt-4">
              <div className="w-[64px] h-[64px] flex items-center justify-center">
                {/* Visual Placeholder for AI Prompts Icon */}
                <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                   <path d="M30 5L5 20L30 35L55 20L30 5Z" stroke="#13144d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                   <path d="M5 40L30 55L55 40" stroke="#13144d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                   <path d="M5 30L30 45L55 30" stroke="#13144d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            <h3 className="text-[#13144d] text-[24px] font-bold leading-[1.2] mb-4">
              AI prompts list for international growth
            </h3>
            <p className="text-[#13144d] text-[16px] leading-[1.6] opacity-90">
              25+ ready-to-use AI prompts to supercharge your international growth actions from market research to campaign creation.
            </p>
          </div>

          {/* Case Study Card (Center) */}
          <div className="col-span-12 lg:col-span-6 bg-white border border-[#e5e7eb] rounded-[24px] overflow-hidden flex flex-col lg:flex-row shadow-brand">
            <div className="lg:w-1/2 relative bg-[#d6f0ff]/30 p-4">
               {/* Mockup visualization */}
               <div className="relative w-full h-[300px] lg:h-full bg-[#f4f8fb] rounded-xl overflow-hidden border border-border shadow-sm">
                  <div className="absolute top-0 left-0 w-full h-8 bg-white border-b border-border flex items-center px-3 space-x-1">
                    <div className="w-2 h-2 rounded-full bg-[#ff5f57]" />
                    <div className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
                    <div className="w-2 h-2 rounded-full bg-[#27c93f]" />
                  </div>
                  <div className="pt-12 p-4">
                    <div className="w-full h-4 bg-gray-200 rounded animate-pulse mb-3" />
                    <div className="w-3/4 h-32 bg-gray-100 rounded mb-4" />
                    <div className="w-1/2 h-3 bg-gray-200 rounded" />
                  </div>
               </div>
            </div>
            <div className="lg:w-1/2 p-8 flex flex-col justify-center relative">
              <span className="absolute top-6 right-6 bg-[#13144d] text-white text-[12px] font-bold px-2 py-1 rounded-sm uppercase">
                Case Study
              </span>
              <div className="mb-6">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/svgs/67a33e87159c9b87891159e6_icon_20card_20case_20stud-32.svg"
                  alt="Case Study Icon"
                  width={48}
                  height={48}
                  className="w-12 h-12"
                />
              </div>
              <p className="text-[#13144d] text-[16px] leading-[1.6] opacity-90">
                Weglot removed the need for dev support and allowed REVIEWS.io to automate their manual translation process. This led to a reduction in human error, and a translated blog that needed little management.
              </p>
            </div>
          </div>

          {/* SEO Guide Card */}
          <div className="col-span-12 lg:col-span-3 bg-[#f72a85] rounded-[24px] p-8 flex flex-col relative text-white h-full">
            <span className="absolute top-6 right-6 bg-white text-[#f72a85] text-[14px] font-medium px-3 py-1 rounded-sm uppercase tracking-wider">
              Guide
            </span>
            <div className="mb-8 mt-4">
              <div className="w-[64px] h-[64px] flex items-center justify-center">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                </svg>
              </div>
            </div>
            <h3 className="text-white text-[24px] font-bold leading-[1.2] mb-4">
              Multilingual SEO Best Practices: Your Implementation Guide
            </h3>
            <p className="text-white text-[16px] leading-[1.6] opacity-90">
              Answers to your multilingual SEO questions: hreflang implementation, URL structures, avoiding duplicate content, best practices, and real company examples.
            </p>
          </div>

          {/* Bottom Row: E-book (Left), Blog (Right) */}
          
          {/* E-book Card */}
          <div className="col-span-12 lg:col-span-6 bg-[#d6f0ff] rounded-[24px] p-8 flex flex-col relative h-[320px] justify-end">
            <span className="absolute top-6 right-6 bg-white text-[#13144d] text-[14px] font-medium px-3 py-1 rounded-sm uppercase tracking-wider">
              E-book
            </span>
            <div className="absolute top-8 left-8">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="12" y="8" width="24" height="32" rx="2" stroke="#13144d" strokeWidth="2" />
                <path d="M12 32H36" stroke="#13144d" strokeWidth="2" />
                <circle cx="24" cy="20" r="4" stroke="#13144d" strokeWidth="2" />
              </svg>
            </div>
            <div>
              <h3 className="text-[#13144d] text-[24px] font-bold leading-[1.2] mb-4">
                Best practices for translating your website
              </h3>
              <p className="text-[#13144d] text-[16px] leading-[1.6] opacity-90">
                Learn how to complete a thoroughly translated and localized website and appeal to global audiences with our comprehensive ebook.
              </p>
            </div>
          </div>

          {/* Blog (Study) Card */}
          <div className="col-span-12 lg:col-span-6 bg-[#f4f8fb] rounded-[24px] p-8 flex flex-col relative h-[320px] justify-end group cursor-pointer transition-transform duration-300 hover:scale-[1.01]">
            <span className="absolute top-6 right-6 bg-white text-[#13144d] text-[14px] font-medium px-3 py-1 rounded-sm uppercase tracking-wider">
              Blog
            </span>
            <div className="absolute top-8 left-8">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#13144d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
              </svg>
            </div>
            <div>
              <h3 className="text-[#13144d] text-[24px] font-bold leading-[1.2] mb-4">
                Does AI Favor Translated Content? (+1.3 Million Citations Analyzed)
              </h3>
              <p className="text-[#13144d] text-[16px] leading-[1.6] opacity-90">
                Websites with translations gain 327% more visibility in Google AI Overviews and ChatGPT. Learn why untranslated sites risk losing global traffic with our study of 1.3 million citations
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Resources;