import React from 'react';
import Image from 'next/image';

const CoreFeatures = () => {
  return (
    <section className="bg-white">
      {/* Intro Heading Section */}
      <div className="container mx-auto px-6 pt-[112px] pb-[40px] text-center">
        <h2 className="text-[48px] font-bold leading-[1.1] tracking-[-0.02em] text-[#13144d] max-w-[800px] mx-auto">
          Start your website’s<br />multilingual growth with AI
        </h2>
      </div>

      {/* Feature 1: 110+ Languages */}
      <div className="container mx-auto px-6 py-[56px]">
        <div className="bg-[#f4f8fb] rounded-[24px] overflow-hidden flex flex-col md:flex-row items-center md:gap-[80px] p-8 md:p-16">
          <div className="flex-1 order-2 md:order-1 flex justify-center">
            {/* Mockup Placeholder - In a real scenario, this would be a specific asset */}
            <div className="relative w-full max-w-[600px] aspect-[4/3] flex items-center justify-center">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/images/68adbafcd5c33be0c6c14f28_AI_20Language_20Model_20--15.avif"
                alt="Available in 110+ languages"
                layout="fill"
                objectFit="contain"
                className="rounded-[12px] card-shadow"
              />
            </div>
          </div>
          <div className="flex-1 order-1 md:order-2 mb-12 md:mb-0">
            <h3 className="text-[32px] md:text-[40px] font-bold leading-[1.1] text-[#13144d] mb-6">
              Make your website available in 110+ languages
            </h3>
            <p className="text-[18px] leading-[1.6] text-[#13144d] opacity-90 mb-8">
              Add Weglot to any website to get a fully translated site in minutes. Our no-tech integration is so simple, anyone can do it. You’ll be ready to launch your translated site in a couple of clicks.
            </p>
            <a href="#" className="inline-flex items-center gap-2 text-[16px] font-bold text-[#4b36cc] hover:underline">
              See our integrations 
              <span className="text-[20px]">→</span>
            </a>
          </div>
        </div>
      </div>

      {/* Feature 2: AI Translation */}
      <div className="container mx-auto px-6 py-[56px]">
        <div className="bg-[#d6f0ff] rounded-[24px] overflow-hidden flex flex-col md:flex-row items-center md:gap-[80px] p-8 md:p-16">
          <div className="flex-1 mb-12 md:mb-0">
            <h3 className="text-[32px] md:text-[40px] font-bold leading-[1.1] text-[#13144d] mb-6">
              Translate with AI and scale faster
            </h3>
            <p className="text-[18px] leading-[1.6] text-[#13144d] opacity-90 mb-8">
              Skip the manual work and scale faster with AI-powered website translation. Get to market with accurate, instant translations, then let our built-in AI Language Model do the rest. It learns, improves, and adapts to your brand’s tone of voice, so your multilingual site always sounds like you.
            </p>
            <a href="#" className="inline-flex items-center gap-2 text-[16px] font-bold text-[#4b36cc] hover:underline">
              Learn more about how we use AI 
              <span className="text-[20px]">→</span>
            </a>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="relative w-full max-w-[600px] aspect-[4/3] flex items-center justify-center">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/images/68adbafcd5c33be0c6c14f28_AI_20Language_20Model_20--15.avif"
                alt="AI Translation interface"
                layout="fill"
                objectFit="contain"
                className="rounded-[12px] card-shadow"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Feature 3: Quality Control */}
      <div className="container mx-auto px-6 py-[56px]">
        <div className="bg-[#f2e2ff] rounded-[24px] overflow-hidden flex flex-col md:flex-row items-center md:gap-[80px] p-8 md:p-16">
          <div className="flex-1 order-2 md:order-1 flex justify-center">
            <div className="relative w-full max-w-[600px] aspect-[4/3] flex items-center justify-center">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/images/67dacfc03e31ab0e20e181a5_Manual_20review_20_26_20e-16.avif"
                alt="Human editing interface"
                layout="fill"
                objectFit="contain"
                className="rounded-[12px] card-shadow"
              />
            </div>
          </div>
          <div className="flex-1 order-1 md:order-2 mb-12 md:mb-0">
            <h3 className="text-[32px] md:text-[40px] font-bold leading-[1.1] text-[#13144d] mb-6">
              Refine with human editing and control quality
            </h3>
            <p className="text-[18px] leading-[1.6] text-[#13144d] opacity-90 mb-8">
              Maintain full editing control over your translations. Minimize effort with set-and-forget translation rules, collaborate with teammates, and order professional translators to maximum the quality.
            </p>
            <a href="#" className="inline-flex items-center gap-2 text-[16px] font-bold text-[#4b36cc] hover:underline">
              Learn more about translation quality 
              <span className="text-[20px]">→</span>
            </a>
          </div>
        </div>
      </div>

      {/* Feature 4: Multilingual SEO */}
      <div className="container mx-auto px-6 py-[56px] pb-[112px]">
        <div className="bg-[#f4f8fb] rounded-[24px] overflow-hidden flex flex-col md:flex-row items-center md:gap-[80px] p-8 md:p-16">
          <div className="flex-1 mb-12 md:mb-0">
            <h3 className="text-[32px] md:text-[40px] font-bold leading-[1.1] text-[#13144d] mb-6">
              Built-in multilingual SEO
            </h3>
            <p className="text-[18px] leading-[1.6] text-[#13144d] opacity-90 mb-8">
              Reach global audiences faster with Weglot’s native multilingual SEO features. Weglot handles the technical setup, including language-specific URLs, hreflang tags for accurate indexing, and translated metadata to boost your online visibility in every market.
            </p>
            <a href="#" className="inline-flex items-center gap-2 text-[16px] font-bold text-[#4b36cc] hover:underline">
              Learn more about multilingual SEO 
              <span className="text-[20px]">→</span>
            </a>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="relative w-full max-w-[600px] aspect-[4/3] flex items-center justify-center">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b56b4ef8-31cf-4fa8-9cd3-de6c8099a485-weglot-com/assets/images/67c5dcb2d22e91304ff8d93c_Multilingual_20SEO_20-_20-17.avif"
                alt="Multilingual SEO visualized"
                layout="fill"
                objectFit="contain"
                className="rounded-[12px] card-shadow"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoreFeatures;