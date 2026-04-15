'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { useForm, ValidationError } from '@formspree/react';

export default function Home() {
  const [year, setYear] = useState('');
  const [videoLoaded, setVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  
  // Formspree hook - YOUR WORKING ENDPOINT
  const [state, handleSubmit] = useForm('mdaykjyk');

  useEffect(() => {
    setYear(new Date().getFullYear().toString());
    
    // Play background video
    if (videoRef.current) {
      videoRef.current.play().catch(e => console.log('Background video play failed:', e));
    }
    
    // Auto-play service videos when they come into view
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const video = entry.target as HTMLVideoElement;
          video.play().catch(e => console.log('Video play failed:', e));
        } else {
          const video = entry.target as HTMLVideoElement;
          video.pause();
        }
      });
    }, { threshold: 0.3 });

    videoRefs.current.forEach(video => {
      if (video) observer.observe(video);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  // WhatsApp chat function with country codes
  const openWhatsApp = () => {
    const phoneNumber = "254100360095";
    const message = "Hello Carlosuite! I'm interested in your design services.";
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const openWhatsAppSecond = () => {
    const phoneNumber = "254717194197";
    const message = "Hello Carlosuite! I'm interested in your design services.";
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  // Social links
  const socialLinks = {
    behance: "https://www.behance.net/carlokatete",
    pinterest: "https://www.pinterest.com/carlosuitemini/",
    instagram: "https://www.instagram.com/carlosuite_mini/",
    facebook: "https://www.facebook.com/profile.php?id=61566613822822",
    youtube: "https://www.youtube.com/@carlosuite.mini23",
    tiktok: "https://www.tiktok.com/@carlo56088"
  };

  // Rate Card Data
  const rateCardItems = [
    { service: "Logo Design", details: "2-3 concepts · Up to 2 revisions · Final files PNG, JPG, PDF", price: "From $60" },
    { service: "Branding Package", details: "Logo · Colour palette · Typography · Brand guidelines", price: "From $100" },
    { service: "Flyer/Poster/Banner Design", details: "Print ready · Digital ready · 2 revisions", price: "From $40" },
    { service: "Social Media Templates", details: "5 branded templates (IF/FB/X)", price: "From $30" },
    { service: "Business Cards", details: "Custom layout · Print ready", price: "From $50" },
    { service: "Content Design", details: "Infographics, Brochures, Presentations", price: "From $80" },
    { service: "Motion Graphics & Video Edits", details: "Short promos, reels, intros", price: "From $100" },
    { service: "Custom Requests", details: "Tailored to your needs", price: "Quote on request" },
  ];

  const services = [
    { id: 1, icon: '🎨', title: 'Graphic Design', desc: 'Bold layouts, modern aesthetics & vector mastery', type: 'image', path: '/graphicdesign.jpg' },
    { id: 2, icon: '💎', title: 'High-End Graphic Design', desc: 'Luxury branding, editorial layouts, premium identity', type: 'image', path: '/highendgraphicdesign.jpg' },
    { id: 3, icon: '🎬', title: 'Cinematic Marketing', desc: 'Story-driven visuals, motion graphics & video ads', type: 'video', path: '/cinematicmarketting.mp4' },
    { id: 4, icon: '📈', title: 'Brand Elevation', desc: 'Strategic rebranding, identity refresh, market repositioning', type: 'video', path: '/brandelevation.mp4' },
    { id: 5, icon: '🎭', title: 'Visual Identity Design', desc: 'Logos, color systems, typography & brand guidelines', type: 'image', path: '/visualidentity.jpg' },
    { id: 6, icon: '📱', title: 'UI & Digital Graphics', desc: 'Web visuals, social media kits, UI assets & banners', type: 'video', path: '/ui&digitalgraphics.mp4' },
    { id: 7, icon: '📢', title: 'Scroll-Stopping Ads', desc: 'High-conversion static & animated ad creatives', type: 'video', path: '/scrollstoppingads.mp4' },
    { id: 8, icon: '🎲', title: '3D & Motion Graphics', desc: 'Cinematic 3D elements, product renders, dynamic loops', type: 'video', path: '/3d&motiongraphics.mp4' },
  ];

  const detailedServices = [
    { icon: '👑', title: 'Premium Brand Identity', desc: 'Visual Strategy & Intentional Visuals — story-driven identities that resonate with premium audiences.', features: ['Logo suite', 'Brand messaging', 'Visual guidelines'] },
    { icon: '🎯', title: 'High-End Graphic Design', desc: 'Cinematic & Dynamic Designs — editorial layouts, high-fashion visuals, and artistic compositions.', features: ['Motion integration', 'Photorealistic mockups', 'Custom typography'] },
    { icon: '⚡', title: 'Marketing & Ads', desc: 'Scroll-stopping visuals optimized for social media, Google Ads, and programmatic campaigns.', features: ['A/B tested creatives', 'Cinematic ad edits', 'Analytics integration'] },
  ];

  const specialties = ['Packaging', 'Typography', 'Print Design', 'Social Kits', 'Posters', 'Editorial', 'Label Design', 'Presentation Decks'];

  return (
    <div className="relative bg-black text-white min-h-screen font-sans">
      {/* Full Page Background Video - Blurred */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        <video
          ref={videoRef}
          src="/background.mp4"
          autoPlay
          loop
          muted
          playsInline
          className={`w-full h-full object-cover transition-opacity duration-1000 ${videoLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoadedData={() => setVideoLoaded(true)}
          style={{ filter: 'blur(8px) brightness(0.4)' }}
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        
        {/* Hero Section */}
        <section className="min-h-[90vh] flex flex-col justify-center items-center text-center px-6 relative">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
          
          <div className="relative z-10">
            <div className="mb-6 flex justify-center">
              <Image 
                src="/logo.jpg" 
                alt="Carlosuite Logo" 
                width={100} 
                height={100} 
                className="rounded-2xl shadow-2xl border-2 border-blue-500/30 hover:scale-105 transition-transform duration-300 bg-black/30 backdrop-blur-sm"
                priority
              />
            </div>
            
            <h1 className="text-6xl md:text-8xl font-extrabold bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
              Carlosuite
            </h1>
            
            <p className="text-xl md:text-2xl text-orange-400 font-semibold mt-2 tracking-wide">
              AdVista Creations
            </p>
            
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-orange-500 mx-auto mt-4 rounded-full"></div>
            <p className="mt-6 text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto">
              Premium Visuals. Intentional Design. <span className="text-blue-400 font-bold">Powerful Branding.</span>
            </p>
            <div className="mt-10 flex gap-5 justify-center flex-wrap">
              <button onClick={() => scrollTo('services')} className="px-8 py-3.5 bg-blue-600 hover:bg-blue-500 rounded-full font-semibold text-lg transition-all shadow-lg hover:shadow-blue-500/25 flex items-center gap-2 backdrop-blur-sm">
                View Services <span>→</span>
              </button>
              <button onClick={() => scrollTo('about')} className="px-8 py-3.5 bg-purple-600 hover:bg-purple-500 rounded-full font-semibold text-lg transition-all shadow-lg flex items-center gap-2 backdrop-blur-sm">
                📖 About Us
              </button>
              <button onClick={() => scrollTo('rates')} className="px-8 py-3.5 bg-orange-500 hover:bg-orange-600 rounded-full font-semibold text-lg transition-all shadow-lg flex items-center gap-2 backdrop-blur-sm">
                💰 Rate Card
              </button>
              <button onClick={() => scrollTo('contact')} className="px-8 py-3.5 bg-gray-700 hover:bg-gray-600 rounded-full font-semibold text-lg transition-all shadow-lg flex items-center gap-2 backdrop-blur-sm">
                ✉ Contact Me
              </button>
            </div>
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer animate-bounce" onClick={() => window.scrollBy({ top: 600, behavior: 'smooth' })}>
              <div className="text-gray-400 text-2xl">↓</div>
            </div>
          </div>
        </section>

        {/* About Us Section */}
        <section id="about" className="py-20 px-6 max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-5xl mb-3">🌟</div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
              About Us
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-orange-500 mx-auto mt-3 rounded-full"></div>
          </div>

          <div className="bg-gradient-to-br from-gray-900/80 to-gray-950/80 rounded-3xl p-8 md:p-10 border border-gray-800 shadow-2xl backdrop-blur-md">
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold text-blue-400">
                Carlosuite_AdVista Creations
              </h3>
            </div>
            
            <div className="space-y-6 text-gray-200 leading-relaxed">
              <p className="text-lg">
                At <span className="text-blue-400 font-semibold">Carlosuite_AdVista Creations</span>, we deliver creative design solutions that elevate brands and communicate powerful stories. We specialize in graphic design and digital branding, helping individuals and businesses build strong, distinctive identities.
              </p>
              
              <p>
                From logos and brand kits to social media and marketing materials, our work combines creativity with strategy to produce clean, modern, and effective designs.
              </p>
              
              <p>
                With a client-focused approach and a commitment to quality, we aim to deliver results that inspire, engage, and grow your brand.
              </p>
              
              <div className="pt-4 text-center">
                <p className="text-xl font-semibold text-orange-400">
                  Let's bring your vision to life. ✨
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 pt-6 border-t border-gray-700">
              <div className="text-center">
                <div className="text-3xl mb-2">🎨</div>
                <div className="font-bold text-blue-400">Creativity</div>
                <div className="text-sm text-gray-400">Unique designs that stand out</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">📊</div>
                <div className="font-bold text-blue-400">Strategy</div>
                <div className="text-sm text-gray-400">Data-driven design decisions</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">💎</div>
                <div className="font-bold text-blue-400">Quality</div>
                <div className="text-sm text-gray-400">Premium results every time</div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section id="services" className="py-20 px-6 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-200 to-white bg-clip-text text-transparent">
              Core Expertise
            </h2>
            <p className="text-gray-300 mt-3">Tailored visual solutions that elevate brands and captivate audiences</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, idx) => (
              <div 
                key={service.id} 
                className="relative rounded-2xl overflow-hidden group cursor-pointer h-64 backdrop-blur-sm"
                style={{ minHeight: '280px' }}
              >
                {service.type === 'image' ? (
                  <div className="absolute inset-0">
                    <Image
                      src={service.path}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-all"></div>
                  </div>
                ) : (
                  <div className="absolute inset-0">
                    <video
                      ref={el => { if (el) videoRefs.current[idx] = el }}
                      src={service.path}
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-all"></div>
                  </div>
                )}
                
                <div className="relative z-10 h-full flex flex-col justify-end p-6">
                  <div className="text-4xl mb-2 transition-transform group-hover:scale-110 inline-block w-fit">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-1 text-white">{service.title}</h3>
                  <p className="text-gray-200 text-sm">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Rate Card Section */}
        <section id="rates" className="py-20 px-6 max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-5xl mb-3">💰</div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-400 via-yellow-400 to-orange-400 bg-clip-text text-transparent">
              2026 Rates Card
            </h2>
            <p className="text-gray-300 mt-3">Transparent pricing for quality design services</p>
          </div>

          <div className="bg-gradient-to-br from-gray-900/90 to-gray-950/90 rounded-3xl border border-gray-800 overflow-hidden shadow-2xl backdrop-blur-md">
            <div className="grid grid-cols-12 gap-4 p-5 bg-gradient-to-r from-blue-600/20 to-orange-600/20 border-b border-gray-800 font-bold">
              <div className="col-span-7 md:col-span-6 text-lg">SERVICE</div>
              <div className="col-span-5 md:col-span-4 text-lg">DETAILS</div>
              <div className="col-span-0 md:col-span-2 text-lg text-right hidden md:block">PRICE</div>
            </div>

            <div className="divide-y divide-gray-800">
              {rateCardItems.map((item, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-4 p-5 hover:bg-white/5 transition-all duration-300">
                  <div className="col-span-7 md:col-span-6">
                    <div className="font-bold text-blue-400">{item.service}</div>
                  </div>
                  <div className="col-span-5 md:col-span-4">
                    <div className="text-sm text-gray-300">{item.details}</div>
                  </div>
                  <div className="col-span-0 md:col-span-2 text-right hidden md:block">
                    <div className="font-semibold text-orange-400">{item.price}</div>
                  </div>
                  <div className="col-span-12 md:hidden mt-2">
                    <div className="font-semibold text-orange-400 text-right">{item.price}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-6 bg-black/40 border-t border-gray-800">
              <h3 className="font-bold text-xl mb-3 text-blue-400">📋 Notes & Terms</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-300">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-green-400">✓</span> All designs include standard file formats (JPG, PNG, PDF)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-400">✓</span> Additional revisions beyond package: $10 per revision
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-400">✓</span> 50% deposit required to start work
                  </li>
                </ul>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-green-400">✓</span> Printing costs are not included
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-400">✓</span> Delivery time depends on project scope
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-400">✓</span> All prices in USD
                  </li>
                </ul>
              </div>
              
              <div className="mt-6 pt-4 border-t border-gray-700 text-center">
                <p className="text-gray-300 mb-3">📞 For custom projects or questions, contact me directly:</p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <button onClick={openWhatsApp} className="inline-flex items-center gap-2 px-6 py-2 bg-green-600 hover:bg-green-500 rounded-full transition-all">
                    <span>💬</span> Chat on WhatsApp (+254 100 360095)
                  </button>
                  <button onClick={openWhatsAppSecond} className="inline-flex items-center gap-2 px-6 py-2 bg-green-600 hover:bg-green-500 rounded-full transition-all">
                    <span>💬</span> Chat on WhatsApp (+254 717 194197)
                  </button>
                </div>
                <p className="text-sm text-gray-400 mt-3">+254 717 194 197 / +254 100 360 095</p>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Services */}
        <section className="py-16 px-6 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10">
            <h2 className="text-3xl md:text-4xl font-bold">
              <span className="border-l-4 border-blue-500 pl-4">What I Do</span>
            </h2>
            <p className="text-gray-400 mt-2 md:mt-0">Premium craftsmanship, every pixel intentional</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {detailedServices.map((service, idx) => (
              <div key={idx} className="bg-gradient-to-br from-gray-900/90 to-gray-950/90 p-7 rounded-2xl border border-gray-800 hover:transform hover:-translate-y-2 transition-all duration-300 backdrop-blur-sm">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="font-bold text-2xl mb-2">{service.title}</h3>
                <p className="text-gray-300 leading-relaxed">{service.desc}</p>
                <div className="mt-4 space-y-1">
                  {service.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex gap-2 text-xs text-gray-400">
                      <span className="text-blue-400">✓</span> {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Extra Design Specialties */}
        <section className="py-12 px-6 max-w-7xl mx-auto">
          <div className="bg-gray-900/40 rounded-3xl p-8 md:p-10 border border-gray-800/60 backdrop-blur-md">
            <div className="flex flex-wrap justify-between items-center gap-5">
              <div>
                <span className="text-blue-400 font-semibold tracking-wider">✦ GRAPHIC DESIGN ECOSYSTEM</span>
                <h3 className="text-2xl md:text-3xl font-bold mt-2">All design disciplines under one roof</h3>
                <p className="text-gray-300 max-w-xl mt-2">From packaging to digital assets — fully tailored solutions.</p>
              </div>
              <div className="flex gap-3 flex-wrap">
                {specialties.map((item, i) => (
                  <div key={i} className="bg-black/50 px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-500/20 transition cursor-pointer">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section - NOW WORKING WITH FORMSPREE */}
        <section id="contact" className="py-20 px-6 max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-5xl mb-3 inline-block animate-bounce">✨</div>
            <h2 className="text-4xl md:text-5xl font-bold">Let's Create <span className="text-blue-400">Magic</span></h2>
            <p className="text-gray-300 mt-2">Ready to elevate your brand? Reach out and let's talk visuals.</p>
          </div>
          
          <div className="flex flex-col lg:flex-row gap-10">
            <div className="flex-1 bg-gray-900/50 rounded-2xl p-7 border border-gray-800 backdrop-blur-md">
              <div className="flex items-center gap-4 mb-6 cursor-pointer hover:bg-gray-800/50 p-3 rounded-xl transition" onClick={() => window.location.href = 'mailto:carlosuite.mini@gmail.com'}>
                <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-2xl">✉</div>
                <div>
                  <p className="text-sm text-gray-400">Email me directly</p>
                  <p className="text-lg font-mono text-blue-300">carlosuite.mini@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 mb-6 cursor-pointer hover:bg-gray-800/50 p-3 rounded-xl transition" onClick={openWhatsApp}>
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center text-2xl">💬</div>
                <div>
                  <p className="text-sm text-gray-400">Chat on WhatsApp</p>
                  <p className="text-lg font-medium text-green-400">+254 100 360 095</p>
                </div>
              </div>

              <div className="flex items-center gap-4 mb-6 cursor-pointer hover:bg-gray-800/50 p-3 rounded-xl transition" onClick={openWhatsAppSecond}>
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center text-2xl">💬</div>
                <div>
                  <p className="text-sm text-gray-400">Chat on WhatsApp</p>
                  <p className="text-lg font-medium text-green-400">+254 717 194 197</p>
                </div>
              </div>
              
              <div className="mt-8 pt-4 border-t border-gray-800">
                <p className="text-sm text-gray-400 mb-4">Follow me on social media</p>
                <div className="flex gap-4 flex-wrap">
                  <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-pink-500 transition text-2xl">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href={socialLinks.behance} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition text-2xl">
                    <i className="fab fa-behance"></i>
                  </a>
                  <a href={socialLinks.pinterest} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-500 transition text-2xl">
                    <i className="fab fa-pinterest"></i>
                  </a>
                  <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-600 transition text-2xl">
                    <i className="fab fa-facebook"></i>
                  </a>
                  <a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-red-600 transition text-2xl">
                    <i className="fab fa-youtube"></i>
                  </a>
                  <a href={socialLinks.tiktok} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition text-2xl">
                    <i className="fab fa-tiktok"></i>
                  </a>
                </div>
              </div>
            </div>
            
            {/* WORKING FORMSPREE FORM */}
            <div className="flex-1">
              {state.succeeded ? (
                <div className="bg-green-600/20 border border-green-500 rounded-2xl p-8 text-center backdrop-blur-md">
                  <div className="text-5xl mb-3">✅</div>
                  <h3 className="text-2xl font-bold text-green-400 mb-2">Message Sent!</h3>
                  <p className="text-gray-300">Thank you for reaching out. I'll get back to you soon!</p>
                  <button 
                    onClick={() => window.location.reload()} 
                    className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-500 rounded-full transition"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5 bg-gray-900/40 p-6 rounded-2xl border border-gray-800 backdrop-blur-md">
                  <div>
                    <input
                      type="text"
                      name="name"
                      placeholder="Your name"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-700 text-white placeholder-gray-400 focus:border-blue-500 outline-none transition"
                    />
                    <ValidationError field="name" errors={state.errors} className="text-red-400 text-sm mt-1" />
                  </div>
                  
                  <div>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email address"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-700 text-white placeholder-gray-400 focus:border-blue-500 outline-none transition"
                    />
                    <ValidationError field="email" errors={state.errors} className="text-red-400 text-sm mt-1" />
                  </div>
                  
                  <div>
                    <textarea
                      name="message"
                      rows={4}
                      placeholder="Tell me about your project..."
                      required
                      className="w-full px-4 py-3 rounded-xl bg-gray-800/80 border border-gray-700 text-white placeholder-gray-400 focus:border-blue-500 outline-none transition resize-none"
                    ></textarea>
                    <ValidationError field="message" errors={state.errors} className="text-red-400 text-sm mt-1" />
                  </div>
                  
                  <button 
                    type="submit" 
                    disabled={state.submitting}
                    className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 py-3.5 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {state.submitting ? (
                      <>⏳ Sending...</>
                    ) : (
                      <>📨 Send Message</>
                    )}
                  </button>
                  
                  {state.errors && Object.keys(state.errors).length > 0 && !state.submitting && (
                    <p className="text-orange-400 text-sm text-center">Please fix the errors above and try again.</p>
                  )}
                </form>
              )}
            </div>
          </div>
        </section>

        <footer className="border-t border-gray-800 py-8 px-6 text-center text-gray-400">
          <p>© {year} Carlosuite | AdVista Creations. All rights reserved.</p>
          <p className="text-sm mt-2">Premium Visuals & Intentional Design — Powerful Branding</p>
          <div className="flex justify-center gap-4 mt-3 text-xs">
            <span>⚡ Cinematic DNA</span>
            <span>🎨 High-End Graphics</span>
            <span>🚀 Brand Elevation</span>
          </div>
        </footer>
      </div>

      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" />
    </div>
  );
}