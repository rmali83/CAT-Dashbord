"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null);

  return (
    <nav className="sticky top-0 z-[1000] w-full bg-white border-b border-[#e5e7eb] font-sans">
      <div className="container-medium mx-auto max-w-[1280px] px-6 h-[88px] flex items-center justify-between">
        {/* Left Side: Logo & Language Selector */}
        <div className="flex items-center gap-6">
          <Link href="/" className="block">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/svgs/678640efd4d181f55a374fd9_weglot_20logo-1.svg"
              alt="Weglot logo"
              width={130}
              height={32}
              className="h-[32px] w-auto"
            />
          </Link>

          <div 
            className="relative group"
            onMouseEnter={() => setActiveDropdown("language")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button className="flex items-center gap-2 py-2 px-3 bg-[#f2e2ff] border-[3px] border-[#13144d] shadow-[3px_3px_0px_#13144d] rounded-sm text-[#13144d] text-sm font-bold transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#13144d]">
              English
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/svgs/6786438aa08bc05b3b8c28bc_Vector-2.svg" 
                alt="Arrow down" 
                width={10} 
                height={6} 
              />
            </button>
            
            {activeDropdown === "language" && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-white border-2 border-[#13144d] shadow-brand rounded-md overflow-hidden py-2">
                {["Afrikaans", "Albanian", "Amharic", "Arabic", "Armenian", "Azerbaijani", "Basque", "Belarusian", "Bengali", "Bosnian", "Bulgarian", "Catalan", "Cebuano", "Chichewa", "Chinese", "Corsican", "Croatian", "Czech", "Danish", "Dutch", "English", "Esperanto", "Estonian", "Filipino", "Finnish"].map((lang) => (
                  <a
                    key={lang}
                    href="#"
                    className="block px-4 py-2 text-[#13144d] text-sm font-medium hover:bg-[#f4f8fb]"
                  >
                    {lang}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Center: Main Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          <div className="relative group" onMouseEnter={() => setActiveDropdown("product")} onMouseLeave={() => setActiveDropdown(null)}>
            <button className="flex items-center gap-1.5 text-[#13144d] font-bold text-[16px]">
              Product
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/svgs/677bd20abddfbf90ef7a01c8_Vector-3.svg" 
                alt="arrow" 
                width={10} 
                height={6} 
              />
            </button>
            {activeDropdown === "product" && (
              <div className="absolute top-[50px] left-1/2 -translate-x-1/2 w-[720px] bg-white border border-[#e5e7eb] rounded-xl shadow-brand overflow-hidden flex">
                <div className="flex-1 p-8 grid grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <a href="/features" className="flex gap-4 group/item">
                      <Image src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/svgs/686ce2d398718f0d0ad28691_setting_20blue-4.svg" alt="" width={48} height={48} />
                      <div>
                        <div className="text-[#13144d] font-bold text-[16px] group-hover/item:text-[#4b36cc]">How Weglot Works</div>
                        <div className="text-[#6b7280] text-sm mt-1">Understand how Weglot is the fastest tool</div>
                      </div>
                    </a>
                    <a href="/ai-translation" className="flex gap-4 group/item">
                      <Image src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/svgs/6786678a04a30c17d583e0f5_workflow_20icon_20weglot_-6.svg" alt="" width={48} height={48} />
                      <div>
                        <div className="text-[#13144d] font-bold text-[16px] group-hover/item:text-[#4b36cc]">AI translation</div>
                        <ul className="text-[#6b7280] text-sm mt-1 list-none p-0">
                          <li>AI-powered translations</li>
                          <li>Tone of voice</li>
                        </ul>
                      </div>
                    </a>
                  </div>
                  <div className="space-y-6">
                    <a href="/translation-quality" className="flex gap-4 group/item">
                      <Image src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/svgs/67864b619fcc9573adfe14da_Type_3DTranslation-5.svg" alt="" width={48} height={48} />
                      <div>
                        <div className="text-[#13144d] font-bold text-[16px] group-hover/item:text-[#4b36cc]">Translation quality</div>
                        <div className="text-[#6b7280] text-sm mt-1">Full editing control & Glossary</div>
                      </div>
                    </a>
                    <a href="/control-and-collaboration" className="flex gap-4 group/item">
                      <Image src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/svgs/67c7243afa08d53d121c8493_diamond_20blue-7.svg" alt="" width={48} height={48} />
                      <div>
                        <div className="text-[#13144d] font-bold text-[16px] group-hover/item:text-[#4b36cc]">Control & collaboration</div>
                        <div className="text-[#6b7280] text-sm mt-1">Visual Editor & Exclusions</div>
                      </div>
                    </a>
                  </div>
                </div>
                <div className="w-[180px] bg-[#f4f8fb] p-8 flex flex-col justify-between">
                   <a href="/multilingual-seo" className="group/seo">
                     <Image src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/svgs/678666344ca34b75d9450610_icon_20weglot_20seo-8.svg" alt="" width={48} height={48} className="mb-4" />
                     <div className="text-[#13144d] font-bold text-[16px] group-hover/seo:text-[#4b36cc]">Multilingual SEO</div>
                     <div className="text-[#6b7280] text-sm mt-1">Subdirectories & Hreflang</div>
                   </a>
                </div>
              </div>
            )}
          </div>

          <div className="relative group" onMouseEnter={() => setActiveDropdown("integrations")} onMouseLeave={() => setActiveDropdown(null)}>
            <button className="flex items-center gap-1.5 text-[#13144d] font-bold text-[16px]">
              Integrations
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/svgs/677bd20abddfbf90ef7a01c8_Vector-3.svg" 
                alt="arrow" 
                width={10} 
                height={6} 
              />
            </button>
            {activeDropdown === "integrations" && (
              <div className="absolute top-[50px] left-1/2 -translate-x-1/2 w-[320px] bg-white border border-[#e5e7eb] rounded-xl shadow-brand overflow-hidden p-6">
                <div className="grid grid-cols-1 gap-4">
                  <a href="/wordpress" className="text-[#13144d] font-semibold hover:text-[#4b36cc]">WordPress</a>
                  <a href="/shopify" className="text-[#13144d] font-semibold hover:text-[#4b36cc]">Shopify</a>
                  <a href="/webflow" className="text-[#13144d] font-semibold hover:text-[#4b36cc]">Webflow</a>
                  <hr className="border-[#e5e7eb]" />
                  <a href="/all-integrations" className="text-[#4b36cc] font-bold">See all integrations →</a>
                </div>
              </div>
            )}
          </div>

          <a href="/pricing" className="text-[#13144d] font-bold text-[16px]">Pricing</a>

          <div className="relative group" onMouseEnter={() => setActiveDropdown("solutions")} onMouseLeave={() => setActiveDropdown(null)}>
            <button className="flex items-center gap-1.5 text-[#13144d] font-bold text-[16px]">
              Solutions
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/svgs/677bd20abddfbf90ef7a01c8_Vector-3.svg" 
                alt="arrow" 
                width={10} 
                height={6} 
              />
            </button>
          </div>

          <div className="relative group" onMouseEnter={() => setActiveDropdown("resources")} onMouseLeave={() => setActiveDropdown(null)}>
            <button className="flex items-center gap-1.5 text-[#13144d] font-bold text-[16px]">
              Resources
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/svgs/677bd20abddfbf90ef7a01c8_Vector-3.svg" 
                alt="arrow" 
                width={10} 
                height={6} 
              />
            </button>
          </div>
        </div>

        {/* Right Side: CTA Actions */}
        <div className="flex items-center gap-6">
          <a href="/contact" className="hidden xl:block text-[#13144d] font-bold text-sm tracking-tight whitespace-nowrap">
            Contact sales
          </a>
            <a href="/dashboard" className="text-[#13144d] font-bold text-sm">
              Dashboard
            </a>
          <a
            href="/signup"
            className="bg-[#4b36cc] text-white px-6 py-3 rounded-[8px] btn-text hover:bg-[#3d2ba8] transition-colors whitespace-nowrap"
          >
            Try for free
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;