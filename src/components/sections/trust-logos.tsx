import React from 'react';
import Image from 'next/image';

const TrustLogos = () => {
  const logos = [
    {
      name: 'HBO',
      url: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/svgs/67e958387e00d84a735285e0_HBO-white-19.svg',
      width: 76,
      height: 18,
    },
    {
      name: 'Nielsen',
      url: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/svgs/67e9583ec22904b2b24d6d68_Nielsen-white-20.svg',
      width: 104,
      height: 20,
    },
    {
      name: 'IBM',
      url: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/svgs/67e95839a8ca619091287ba2_IBM-white-21.svg',
      width: 61,
      height: 25,
    },
    {
      name: 'Decathlon',
      url: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/svgs/67e958368336152373a9ccb2_Decathlon-white-22.svg',
      width: 140,
      height: 20,
    },
    {
      name: 'Roche',
      url: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/svgs/67e95b15528c3b1646977f34_Roche-white-23.svg',
      width: 65,
      height: 33,
    },
    {
      name: 'Amazon Studios',
      url: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/images/67d878810b7caa042fa26798_Amazon-white-12.avif',
      width: 120,
      height: 25,
    },
  ];

  return (
    <section 
      className="bg-[#13144d] pt-[64px] pb-[64px] flex flex-col items-center justify-center overflow-hidden"
      style={{
        backgroundColor: '#13144d',
      }}
    >
      <div className="container mx-auto px-6">
        <h2 
          className="text-white text-center font-bold text-[20px] leading-[1.2] mb-[48px] opacity-100"
          style={{
            fontFamily: '"Inter", sans-serif',
            maxWidth: '1000px',
            marginInline: 'auto'
          }}
        >
          111,368+ global brands rely on Weglot to translate their websites
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-x-[60px] gap-y-[40px] md:gap-x-[80px]">
          {logos.map((logo) => (
            <div 
              key={logo.name} 
              className="flex items-center justify-center opacity-100 transform transition-transform hover:scale-105"
            >
              <Image
                src={logo.url}
                alt={`${logo.name} logo`}
                width={logo.width}
                height={logo.height}
                className="h-auto max-w-full grayscale brightness-200"
                style={{
                  objectFit: 'contain',
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustLogos;