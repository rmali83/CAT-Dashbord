import React from 'react';
import Image from 'next/image';

import Link from 'next/link';

const Footer = () => {
  const footerLinks = [
    {
      title: 'Product',
      links: [
        { name: 'Integrations', href: '#' },
        { name: 'WordPress', href: '#', prefix: '- ' },
        { name: 'Squarespace', href: '#', prefix: '- ' },
        { name: 'Shopify', href: '#', prefix: '- ' },
        { name: 'Pricing', href: '#' },
        { name: '110+ Languages', href: '#' },
        { name: 'Sales Presentation', href: '#' },
        { name: 'Weglot Enterprise', href: '#' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'Our Mission', href: '#' },
        { name: 'Partners', href: '#' },
        { name: 'Jobs', href: '#' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { name: 'Getting Started', href: '#' },
        { name: 'Help Center', href: '#' },
        { name: 'Developers', href: '#' },
        { name: 'Guides', href: '#' },
        { name: 'Word Count Tool', href: '#' },
        { name: 'Weglot Academy', href: '#' },
        { name: 'State of Machine Translation Report', href: '#' },
        { name: 'Migration', href: '#' },
        { name: 'Weglot Alternatives', href: '#' },
        { name: 'International Expert Directory', href: '#' },
      ],
    },
    {
      title: 'More',
      links: [
        { name: 'Press', href: '#' },
        { name: 'Terms', href: '#' },
        { name: 'Privacy Policy', href: '#' },
        { name: 'Blog', href: '#' },
        { name: 'Product Roadmap', href: '#' },
        { name: 'Changelog', href: '#' },
        { name: 'Status', href: '#' },
        { name: 'Trust and security', href: '#' },
      ],
    },
  ];

  return (
    <footer className="bg-white pt-[112px] pb-12 overflow-hidden border-t border-[#e5e7eb]">
      <div className="container mx-auto max-w-[1280px] px-6">
        {/* Main Footer Content */}
        <div className="flex flex-wrap lg:flex-nowrap gap-x-8 mb-20">
          {/* Link Columns */}
          <div className="grid grid-cols-2 md:grid-cols-4 w-full lg:w-[65%] gap-y-12">
            {footerLinks.map((column) => (
              <div key={column.title} className="flex flex-col gap-4">
                <h3 className="text-[#13144d] text-[18px] font-bold leading-[1.2] mb-2">
                  {column.title}
                </h3>
                <ul className="flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-[#13144d] opacity-80 hover:opacity-100 text-[14px] font-medium transition-opacity leading-[1.4]"
                      >
                        {link.prefix && <span className="mr-0.5">{link.prefix}</span>}
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right Section: Enterprise & Newsletter */}
          <div className="w-full lg:w-[35%] flex flex-col gap-12 mt-12 lg:mt-0">
            {/* Enterprise Box */}
            <div className="flex flex-col items-start gap-4">
              <h3 className="text-[#13144d] text-[18px] font-bold leading-[1.2]">
                Weglot for Enterprise
              </h3>
              <p className="text-[#13144d] opacity-80 text-[14px] leading-[1.5] max-w-[340px]">
                Discover a powerful and scalable website translation solution with advanced security, custom integrations, guaranteed uptime, and much more.
              </p>
              <a
                href="#"
                className="bg-[#4b36cc] hover:bg-[#3d2ba8] text-white px-6 py-3 rounded-[8px] text-[16px] font-bold leading-none transition-colors"
              >
                Book a demo
              </a>
            </div>

            {/* Newsletter Box */}
            <div className="flex flex-col items-start gap-4">
              <h3 className="text-[#13144d] text-[18px] font-bold leading-[1.2]">
                Subscribe to our newsletter
              </h3>
              <p className="text-[#13144d] opacity-80 text-[14px] leading-[1.5]">
                Stay up to date with the latest Weglot news and tips!
              </p>
              <a
                href="#"
                className="bg-[#4b36cc] hover:bg-[#3d2ba8] text-white px-6 py-3 rounded-[8px] text-[16px] font-bold leading-none transition-colors"
              >
                Subscribe now
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#e5e7eb] flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex-shrink-0">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/svgs/678693113fae2c3fe61170eb_Logo-37.svg" 
                alt="Weglot logo" 
                width={86} 
                height={20}
              />
            </Link>
            <div className="text-[#13144d] opacity-70 text-[12px] whitespace-nowrap">
              Weglot © 2026, Translation as a service. Copyright © 2026 Weglot All rights reserved.
            </div>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="opacity-80 hover:opacity-100 transition-opacity">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/svgs/678695e642b9c955aa259a2d_linkedin-38.svg" 
                alt="LinkedIn" 
                width={20} 
                height={20}
              />
            </a>
            <a href="#" className="opacity-80 hover:opacity-100 transition-opacity">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/svgs/678695e7bcab10cfa68dd73a_instagram-39.svg" 
                alt="Instagram" 
                width={20} 
                height={20}
              />
            </a>
            <a href="#" className="opacity-80 hover:opacity-100 transition-opacity">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/svgs/678695e6bfdca4f1f3b60cb3_twitter-40.svg" 
                alt="Twitter" 
                width={20} 
                height={20}
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;