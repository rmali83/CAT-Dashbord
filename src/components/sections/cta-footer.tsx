import React from 'react';
import Image from 'next/image';

/**
 * CTAFooter Section
 * Clones the blue-background call-to-action section with a rocket icon, 
 * text "Weglot is free — try now!", benefit list, and "Get started free" button.
 */
const CTAFooter = () => {
  const benefits = [
    "No-code solution",
    "AI translation",
    "Full editing control",
    "Multilingual SEO",
    "Language-specific URLs"
  ];

  const rocketIcon = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/svgs/678522e6983de51aba73f5b5_Illustration_20Light_20Co-36.svg";

  return (
    <section className="bg-action w-full overflow-hidden">
      <div className="container mx-auto px-6 py-[80px] lg:py-[112px]">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12 lg:gap-20">
          
          {/* Left Column: Content */}
          <div className="flex-1 max-w-[640px]">
            <div className="mb-8">
              <Image 
                src={rocketIcon} 
                alt="Rocket" 
                width={72} 
                height={72} 
                className="mb-6"
              />
              <h2 className="text-white text-[40px] md:text-[48px] font-bold leading-[1.1] mb-6 tracking-[-0.02em]">
                Weglot is free — try now!
              </h2>
              <p className="text-white/90 text-[18px] md:text-[20px] leading-[1.6] mb-10 max-w-[540px]">
                Get instant access to Weglot and see how it works for yourself. Keep using it for free, or upgrade when you&apos;re ready to unlock premium benefits.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a 
                href="/signup" 
                className="inline-flex items-center justify-center bg-white text-navy font-bold text-[16px] px-8 py-4 rounded-[8px] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                Get started free <span className="ml-2 font-normal text-gray-500">— No commitment</span>
              </a>
            </div>
          </div>

          {/* Right Column: Benefits List */}
          <div className="lg:min-w-[400px]">
            <ul className="space-y-5">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-center text-white text-[18px] md:text-[20px] font-medium">
                  {/* Custom Checkmark Icon */}
                  <div className="mr-4 flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                    <svg 
                      width="14" 
                      height="11" 
                      viewBox="0 0 14 11" 
                      fill="none" 
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path 
                        d="M1 5.5L4.66667 9.16667L12.3333 1.5" 
                        stroke="white" 
                        strokeWidth="2.5" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CTAFooter;