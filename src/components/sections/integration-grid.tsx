import React from 'react';
import Image from 'next/image';

const IntegrationGrid = () => {
  const integrations = [
    {
      name: 'WordPress',
      logo: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/images/67866c29d076c15707f08527_wordpress_20logo-2.webp',
    },
    {
      name: 'Webflow',
      logo: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/images/67866dd2530baa23f5af8093_webflow_20logo-6.webp',
    },
    {
      name: 'Shopify',
      logo: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/images/67866da60c667e65a9c42937_shopify_20logo-3.webp',
    },
    {
      name: 'Squarespace',
      logo: 'https://cdn.prod.website-files.com/677bd20abddfbf90ef7a01bb/67866dd9bd047d7c6b986ced_squarespace_20logo-5.webp',
    },
    {
      name: 'Wix',
      logo: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/images/67866db2ab437eb225443a6d_wix_20logo-4.webp',
    },
    {
      name: 'Custom',
      logo: 'https://cdn.prod.website-files.com/677bd20abddfbf90ef7a01bb/67866de182559345bc515569_custom_20logo-7.webp',
    },
    {
      name: 'Bubble',
      logo: 'https://cdn.prod.website-files.com/677bd20abddfbf90ef7a01bb/67866de94759bfd6b63ca52f_bubble_20logo-8.webp',
    },
    {
      name: 'JS',
      logo: 'https://cdn.prod.website-files.com/677bd20abddfbf90ef7a01bb/67866df2e24177242bbcb78f_js_20logo-9.webp',
    },
    {
      name: 'BigCommerce',
      logo: 'https://cdn.prod.website-files.com/677bd20abddfbf90ef7a01bb/67866dfda4f6f874c7c645bc_bigcommerce_20logo-10.webp',
    },
    {
      name: 'Square',
      logo: 'https://cdn.prod.website-files.com/677bd20abddfbf90ef7a01bb/67866e133c6488a0e86b0388_square_20logo-12.webp',
    },
    {
      name: 'WooCommerce',
      logo: 'https://cdn.prod.website-files.com/677bd20abddfbf90ef7a01bb/67866e08f8885cb15be20188_woo_20logo-11.webp',
    },
    {
      name: 'Webflow2',
      logo: 'https://cdn.prod.website-files.com/677bd20abddfbf90ef7a01bb/67866e1badfec77daab53578_Group%201.svg',
    },
    {
      name: 'Help Scout',
      logo: 'https://cdn.prod.website-files.com/677bd20abddfbf90ef7a01bb/67866e2467d1637dd38e78c4_helpscout_20logo-13.webp',
    },
  ];

  return (
    <section className="py-[112px] bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="relative max-w-[1100px] mx-auto mb-16">
          {/* Decorative Horizontal Bar */}
          <div className="absolute top-1/2 left-[-100px] right-[-100px] h-[32px] bg-primary/90 -translate-y-1/2 z-0 hidden lg:block" style={{ width: 'calc(100% + 200px)' }}></div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-[20px] relative z-10">
            {integrations.map((item, index) => (
              <div
                key={index}
                className="group flex items-center justify-center aspect-square bg-[#f9fafb] rounded-[12px] p-6 transition-all duration-300 hover:shadow-brand hover:-translate-y-1 cursor-pointer"
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  <Image
                    src={item.logo}
                    alt={item.name}
                    width={120}
                    height={40}
                    className="max-h-full max-w-full object-contain filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                  />
                </div>
              </div>
            ))}
            
            {/* "See all integrations" tile */}
            <div className="flex items-center justify-center aspect-square bg-white border-2 border-[#13144d] rounded-[12px] p-6 transition-all duration-300 hover:shadow-brand hover:-translate-y-1 cursor-pointer">
              <span className="text-[#13144d] font-bold text-center text-[16px] leading-[1.2]">
                + See all<br />integrations
              </span>
            </div>
          </div>
        </div>

        <div className="text-center max-w-[800px] mx-auto mt-16">
          <h2 className="text-[48px] font-bold text-[#13144d] leading-[1.1] tracking-[-0.02em] mb-6">
            Weglot is compatible with your marketing stack
          </h2>
          <p className="text-[20px] text-[#13144d] opacity-90 leading-[1.6] mb-8">
            Don’t change the way your website works. Weglot is compatible with any website and hundreds of marketing tools.
          </p>
          <a
            href="/integrations"
            className="inline-flex items-center text-[#13144d] font-bold text-[16px] group"
          >
            Explore all integrations
            <svg
              className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3.33334 8H12.6667M12.6667 8L8.00001 3.33334M12.6667 8L8.00001 12.6667"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
      
      {/* Visual background bridge element mimicking the screenshot vertical fade */}
      <div className="relative mt-[-100px] h-[300px] pointer-events-none z-0">
        <div className="absolute right-[15%] top-0 w-[40px] h-full bg-gradient-to-b from-transparent via-[#f72a85]/20 to-transparent"></div>
      </div>
    </section>
  );
};

export default IntegrationGrid;