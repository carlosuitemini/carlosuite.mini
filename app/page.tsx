'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { useForm, ValidationError } from '@formspree/react';

export default function Home() {
  const [year, setYear] = useState('');
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [state, handleSubmit] = useForm('mdaykjyk');

  useEffect(() => {
    setYear(new Date().getFullYear().toString());
    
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

  const socialLinks = {
    behance: "https://www.behance.net/carlokatete",
    pinterest: "https://www.pinterest.com/carlosuitemini/",
    instagram: "https://www.instagram.com/carlosuite_mini/",
    facebook: "https://www.facebook.com/profile.php?id=61566613822822",
    youtube: "https://www.youtube.com/@carlosuite.mini23",
    tiktok: "https://www.tiktok.com/@carlo56088",
    linkedin: "https://www.linkedin.com/in/charles-katete-0a3020395/"
  };

  const rateCardItems = [
    { service: "Logo Design", details: "2-3 concepts · Up to 2 revisions · Final files PNG, JPG, PDF", price: "From $60" },
    { service: "Branding Package", details: "Logo · Colour palette · Typography · Brand guidelines", price: "From $100" },
    { service: "Flyer/Poster/Banner Design", details: "Print ready · Digital ready · 2 revisions", price: "From $40" },
    { service: "Social Media Templates", details: "5 branded templates for Instagram, Facebook, X", price: "From $30" },
    { service: "Business Cards", details: "Custom layout · Print ready", price: "From $50" },
    { service: "Content Design", details: "Infographics, Brochures, Presentations", price: "From $80" },
    { service: "Motion Graphics & Video Edits", details: "Short promos, reels, intros", price: "From $100" },
    { service: "Custom Requests", details: "Tailored to your needs", price: "Quote on request" },
  ];

  const services = [
    { id: 1, title: 'Graphic Design', desc: 'Bold layouts, modern aesthetics & vector mastery', type: 'image', path: '/graphicdesign.jpg' },
    { id: 2, title: 'High-End Graphic Design', desc: 'Luxury branding, editorial layouts, premium identity', type: 'image', path: '/highendgraphicdesign.jpg' },
    { id: 3, title: 'Cinematic Marketing', desc: 'Story-driven visuals, motion graphics & video ads', type: 'video', path: '/cinematicmarketting.mp4' },
    { id: 4, title: 'Brand Elevation', desc: 'Strategic rebranding, identity refresh, market repositioning', type: 'video', path: '/brandelevation.mp4' },
    { id: 5, title: 'Visual Identity Design', desc: 'Logos, color systems, typography & brand guidelines', type: 'image', path: '/visualidentity.jpg' },
    { id: 6, title: 'UI & Digital Graphics', desc: 'Web visuals, social media kits, UI assets & banners', type: 'video', path: '/ui&digitalgraphics.mp4' },
    { id: 7, title: 'Scroll-Stopping Ads', desc: 'High-conversion static & animated ad creatives', type: 'video', path: '/scrollstoppingads.mp4' },
    { id: 8, title: '3D & Motion Graphics', desc: 'Cinematic 3D elements, product renders, dynamic loops', type: 'video', path: '/3d&motiongraphics.mp4' },
  ];

  const detailedServices = [
    { title: 'Premium Brand Identity', desc: 'Visual Strategy & Intentional Visuals — story-driven identities that resonate with premium audiences.', features: ['Logo suite', 'Brand messaging', 'Visual guidelines'] },
    { title: 'High-End Graphic Design', desc: 'Cinematic & Dynamic Designs — editorial layouts, high-fashion visuals, and artistic compositions.', features: ['Motion integration', 'Photorealistic mockups', 'Custom typography'] },
    { title: 'Marketing & Ads', desc: 'Scroll-stopping visuals optimized for social media, Google Ads, and programmatic campaigns.', features: ['A/B tested creatives', 'Cinematic ad edits', 'Analytics integration'] },
  ];

  const specialties = ['Packaging', 'Typography', 'Print Design', 'Social Kits', 'Posters', 'Editorial', 'Label Design', 'Presentation Decks'];

  return (
    <div style={{ backgroundColor: '#0a0a0a', minHeight: '100vh' }}>
      {/* Main Content */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        
        {/* Hero Section */}
        <section style={{ minHeight: '90vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ maxWidth: '800px' }}>
            <div style={{ marginBottom: '32px', display: 'flex', justifyContent: 'center' }}>
              <Image 
                src="/logo.jpg" 
                alt="Carlosuite Logo" 
                width={100} 
                height={100} 
                style={{ borderRadius: '16px' }}
                priority
              />
            </div>
            
            <h1 style={{ fontSize: '72px', fontWeight: 'bold', marginBottom: '8px', background: 'linear-gradient(135deg, #60a5fa, #a78bfa)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
              Carlosuite
            </h1>
            
            <p style={{ fontSize: '24px', color: '#9ca3af', marginTop: '8px' }}>
              AdVista Creations
            </p>
            
            <div style={{ width: '80px', height: '2px', background: 'linear-gradient(90deg, #3b82f6, #a78bfa)', margin: '24px auto', borderRadius: '2px' }}></div>
            
            <p style={{ marginTop: '32px', fontSize: '20px', color: '#d1d5db', lineHeight: '1.6' }}>
              Premium Visuals. Intentional Design. <span style={{ color: '#3b82f6', fontWeight: 'bold' }}>Powerful Branding.</span>
            </p>
            
            <div style={{ marginTop: '48px', display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button onClick={() => scrollTo('services')} style={{ padding: '12px 32px', background: '#3b82f6', border: 'none', borderRadius: '999px', color: 'white', fontSize: '16px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s' }}>
                View Services
              </button>
              <button onClick={() => scrollTo('about')} style={{ padding: '12px 32px', background: '#7c3aed', border: 'none', borderRadius: '999px', color: 'white', fontSize: '16px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s' }}>
                About Us
              </button>
              <button onClick={() => scrollTo('rates')} style={{ padding: '12px 32px', background: '#f97316', border: 'none', borderRadius: '999px', color: 'white', fontSize: '16px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s' }}>
                Rate Card
              </button>
              <button onClick={() => scrollTo('contact')} style={{ padding: '12px 32px', background: '#374151', border: 'none', borderRadius: '999px', color: 'white', fontSize: '16px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s' }}>
                Contact
              </button>
            </div>
          </div>
        </section>

        {/* About Us Section */}
        <section id="about" style={{ padding: '96px 0' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '16px', background: 'linear-gradient(135deg, #60a5fa, #a78bfa)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
              About Us
            </h2>
            <div style={{ width: '64px', height: '2px', background: 'linear-gradient(90deg, #a78bfa, #f97316)', margin: '0 auto', borderRadius: '2px' }}></div>
          </div>

          <div style={{ background: 'rgba(18, 18, 18, 0.8)', borderRadius: '24px', padding: '48px', maxWidth: '900px', margin: '0 auto', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
            <h3 style={{ fontSize: '28px', fontWeight: 'bold', color: '#60a5fa', textAlign: 'center', marginBottom: '32px' }}>
              Carlosuite | AdVista Creations
            </h3>
            
            <div style={{ color: '#d1d5db', lineHeight: '1.8' }}>
              <p style={{ fontSize: '18px', marginBottom: '24px' }}>
                At <span style={{ color: '#60a5fa', fontWeight: '600' }}>Carlosuite | AdVista Creations</span>, we deliver creative design solutions that elevate brands and communicate powerful stories. We specialize in graphic design and digital branding, helping individuals and businesses build strong, distinctive identities.
              </p>
              
              <p style={{ marginBottom: '24px' }}>
                From logos and brand kits to social media and marketing materials, our work combines creativity with strategy to produce clean, modern, and effective designs.
              </p>
              
              <p style={{ marginBottom: '24px' }}>
                With a client-focused approach and a commitment to quality, we aim to deliver results that inspire, engage, and grow your brand.
              </p>
              
              <div style={{ textAlign: 'center', paddingTop: '16px' }}>
                <p style={{ fontSize: '20px', fontWeight: '600', color: '#f97316' }}>
                  Let's bring your vision to life.
                </p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', marginTop: '48px', paddingTop: '32px', borderTop: '1px solid #1f2937' }}>
              <div style={{ textAlign: 'center' }}>
                <h4 style={{ fontSize: '20px', fontWeight: 'bold', color: '#60a5fa', marginBottom: '8px' }}>Creativity</h4>
                <p style={{ fontSize: '14px', color: '#9ca3af' }}>Unique designs that stand out</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <h4 style={{ fontSize: '20px', fontWeight: 'bold', color: '#60a5fa', marginBottom: '8px' }}>Strategy</h4>
                <p style={{ fontSize: '14px', color: '#9ca3af' }}>Data-driven design decisions</p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <h4 style={{ fontSize: '20px', fontWeight: 'bold', color: '#60a5fa', marginBottom: '8px' }}>Quality</h4>
                <p style={{ fontSize: '14px', color: '#9ca3af' }}>Premium results every time</p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section id="services" style={{ padding: '96px 0' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '16px', background: 'linear-gradient(135deg, #60a5fa, #a78bfa)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
              Core Expertise
            </h2>
            <p style={{ color: '#9ca3af', fontSize: '18px' }}>Tailored visual solutions that elevate brands</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
            {services.map((service, idx) => (
              <div 
                key={service.id} 
                style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', cursor: 'pointer', height: '320px' }}
              >
                {service.type === 'image' ? (
                  <>
                    <Image
                      src={service.path}
                      alt={service.title}
                      fill
                      style={{ objectFit: 'cover', transition: 'transform 0.3s' }}
                    />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, black, transparent)' }}></div>
                  </>
                ) : (
                  <>
                    <video
                      ref={el => { if (el) videoRefs.current[idx] = el }}
                      src={service.path}
                      loop
                      muted
                      playsInline
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
                    />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, black, transparent)' }}></div>
                  </>
                )}
                
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px', zIndex: 10 }}>
                  <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '8px', color: 'white' }}>{service.title}</h3>
                  <p style={{ color: '#e5e7eb', fontSize: '14px' }}>{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Rate Card Section */}
        <section id="rates" style={{ padding: '96px 0' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '16px', background: 'linear-gradient(135deg, #60a5fa, #a78bfa)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
              2026 Rates Card
            </h2>
            <p style={{ color: '#9ca3af', fontSize: '18px' }}>Transparent pricing for quality design services</p>
          </div>

          <div style={{ background: 'rgba(18, 18, 18, 0.8)', borderRadius: '24px', overflow: 'hidden', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 2fr 1fr', gap: '16px', padding: '20px', background: 'rgba(0, 0, 0, 0.3)', borderBottom: '1px solid #1f2937', fontWeight: 'bold', color: '#d1d5db' }}>
              <div>Service</div>
              <div>Details</div>
              <div style={{ textAlign: 'right' }}>Price</div>
            </div>

            <div>
              {rateCardItems.map((item, idx) => (
                <div key={idx} style={{ display: 'grid', gridTemplateColumns: '2fr 2fr 1fr', gap: '16px', padding: '20px', borderBottom: '1px solid #1f2937' }}>
                  <div style={{ fontWeight: '600', color: '#60a5fa' }}>{item.service}</div>
                  <div style={{ fontSize: '14px', color: '#d1d5db' }}>{item.details}</div>
                  <div style={{ textAlign: 'right', fontWeight: '600', color: '#f97316' }}>{item.price}</div>
                </div>
              ))}
            </div>

            <div style={{ padding: '24px', background: 'rgba(0, 0, 0, 0.2)', borderTop: '1px solid #1f2937' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px', color: '#60a5fa' }}>Notes & Terms</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '24px' }}>
                <ul style={{ color: '#d1d5db', fontSize: '14px', listStyle: 'none', padding: 0 }}>
                  <li style={{ marginBottom: '8px' }}>✓ All designs include standard file formats (JPG, PNG, PDF)</li>
                  <li style={{ marginBottom: '8px' }}>✓ Additional revisions beyond package: $10 per revision</li>
                  <li style={{ marginBottom: '8px' }}>✓ 50% deposit required to start work</li>
                </ul>
                <ul style={{ color: '#d1d5db', fontSize: '14px', listStyle: 'none', padding: 0 }}>
                  <li style={{ marginBottom: '8px' }}>✓ Printing costs are not included</li>
                  <li style={{ marginBottom: '8px' }}>✓ Delivery time depends on project scope</li>
                  <li style={{ marginBottom: '8px' }}>✓ All prices in USD</li>
                </ul>
              </div>
              
              <div style={{ textAlign: 'center', paddingTop: '16px', borderTop: '1px solid #1f2937' }}>
                <p style={{ color: '#d1d5db', marginBottom: '16px' }}>For custom projects or questions, contact me directly:</p>
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button onClick={openWhatsApp} style={{ padding: '8px 24px', background: '#059669', border: 'none', borderRadius: '999px', color: 'white', cursor: 'pointer' }}>
                    Chat on WhatsApp (Primary)
                  </button>
                  <button onClick={openWhatsAppSecond} style={{ padding: '8px 24px', background: '#059669', border: 'none', borderRadius: '999px', color: 'white', cursor: 'pointer' }}>
                    Chat on WhatsApp (Secondary)
                  </button>
                </div>
                <p style={{ fontSize: '12px', color: '#9ca3af', marginTop: '12px' }}>+254 717 194 197 / +254 100 360 095</p>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Services */}
        <section style={{ padding: '96px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '48px', flexWrap: 'wrap', gap: '16px' }}>
            <h2 style={{ fontSize: '36px', fontWeight: 'bold', background: 'linear-gradient(135deg, #60a5fa, #a78bfa)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
              What I Do
            </h2>
            <p style={{ color: '#9ca3af' }}>Premium craftsmanship, every pixel intentional</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
            {detailedServices.map((service, idx) => (
              <div key={idx} style={{ background: 'rgba(18, 18, 18, 0.8)', padding: '32px', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <h3 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '12px', background: 'linear-gradient(135deg, #60a5fa, #a78bfa)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{service.title}</h3>
                <p style={{ color: '#d1d5db', lineHeight: '1.6', marginBottom: '16px' }}>{service.desc}</p>
                <div>
                  {service.features.map((feature, fIdx) => (
                    <div key={fIdx} style={{ display: 'flex', gap: '8px', fontSize: '14px', color: '#9ca3af', marginBottom: '8px' }}>
                      <span style={{ color: '#60a5fa' }}>→</span> {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Design Specialties */}
        <section style={{ padding: '48px 0', marginBottom: '48px' }}>
          <div style={{ background: 'rgba(18, 18, 18, 0.8)', borderRadius: '24px', padding: '40px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '24px' }}>
              <div>
                <p style={{ color: '#60a5fa', fontWeight: '600', letterSpacing: '2px', fontSize: '12px', marginBottom: '8px' }}>GRAPHIC DESIGN ECOSYSTEM</p>
                <h3 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '8px', background: 'linear-gradient(135deg, #60a5fa, #a78bfa)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>All design disciplines under one roof</h3>
                <p style={{ color: '#d1d5db' }}>From packaging to digital assets — fully tailored solutions.</p>
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {specialties.map((item, i) => (
                  <div key={i} style={{ padding: '8px 16px', borderRadius: '999px', fontSize: '14px', background: 'rgba(0, 0, 0, 0.5)', color: '#d1d5db' }}>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" style={{ padding: '96px 0' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '16px', background: 'linear-gradient(135deg, #60a5fa, #a78bfa)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
              Let's Create Magic
            </h2>
            <p style={{ color: '#9ca3af', fontSize: '18px' }}>Ready to elevate your brand? Reach out and let's talk visuals.</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px', maxWidth: '1100px', margin: '0 auto' }}>
            <div style={{ background: 'rgba(18, 18, 18, 0.8)', padding: '32px', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
              <div>
                {/* Email with Gmail icon - no filter, maintains original color */}
                <div onClick={() => window.location.href = 'mailto:carlosuite.mini@gmail.com'} style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px', padding: '16px', borderRadius: '12px', cursor: 'pointer', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'} onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <img src="/gmail.png" alt="Email" width={28} height={28} />
                  </div>
                  <div>
                    <p style={{ fontSize: '12px', color: '#9ca3af' }}>Email</p>
                    <p style={{ color: '#93c5fd' }}>carlosuite.mini@gmail.com</p>
                  </div>
                </div>
                
                {/* WhatsApp Primary with WhatsApp icon - original color */}
                <div onClick={openWhatsApp} style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px', padding: '16px', borderRadius: '12px', cursor: 'pointer', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'} onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(34, 197, 94, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <img src="/whatsapp.png" alt="WhatsApp" width={28} height={28} />
                  </div>
                  <div>
                    <p style={{ fontSize: '12px', color: '#9ca3af' }}>WhatsApp</p>
                    <p style={{ color: '#4ade80' }}>+254 100 360 095</p>
                  </div>
                </div>

                {/* WhatsApp Secondary with WhatsApp icon - original color */}
                <div onClick={openWhatsAppSecond} style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px', padding: '16px', borderRadius: '12px', cursor: 'pointer', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'} onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(34, 197, 94, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <img src="/whatsapp.png" alt="WhatsApp" width={28} height={28} />
                  </div>
                  <div>
                    <p style={{ fontSize: '12px', color: '#9ca3af' }}>WhatsApp (Alt)</p>
                    <p style={{ color: '#4ade80' }}>+254 717 194 197</p>
                  </div>
                </div>
              </div>
              
              <div style={{ marginTop: '32px', paddingTop: '24px', borderTop: '1px solid #1f2937' }}>
                <p style={{ fontSize: '14px', fontWeight: '600', color: '#9ca3af', marginBottom: '16px' }}>Socials</p>
                <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', alignItems: 'center' }}>
                  <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#9ca3af', fontSize: '14px', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#E4405F'} onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}>
                    <img src="/instagram.png" alt="Instagram" width={24} height={24} />
                    <span>Instagram</span>
                  </a>
                  <a href={socialLinks.behance} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#9ca3af', fontSize: '14px', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#1769ff'} onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}>
                    <img src="/behance.png" alt="Behance" width={24} height={24} />
                    <span>Behance</span>
                  </a>
                  <a href={socialLinks.pinterest} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#9ca3af', fontSize: '14px', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#BD081C'} onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}>
                    <img src="/pinterest.png" alt="Pinterest" width={24} height={24} />
                    <span>Pinterest</span>
                  </a>
                  <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#9ca3af', fontSize: '14px', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#1877F2'} onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}>
                    <img src="/facebook.png" alt="Facebook" width={24} height={24} />
                    <span>Facebook</span>
                  </a>
                  <a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#9ca3af', fontSize: '14px', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#FF0000'} onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}>
                    <img src="/youtube.png" alt="YouTube" width={24} height={24} />
                    <span>YouTube</span>
                  </a>
                  <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#9ca3af', fontSize: '14px', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#0A66C2'} onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}>
                    <img src="/linkedin.png" alt="LinkedIn" width={24} height={24} />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
            
            <div>
              {state.succeeded ? (
                <div style={{ background: 'rgba(18, 18, 18, 0.8)', padding: '32px', borderRadius: '16px', textAlign: 'center', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                  <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#4ade80', marginBottom: '12px' }}>Message Sent!</h3>
                  <p style={{ color: '#d1d5db' }}>Thank you for reaching out. I'll get back to you soon!</p>
                  <button 
                    onClick={() => window.location.reload()} 
                    style={{ marginTop: '24px', padding: '10px 24px', background: '#3b82f6', border: 'none', borderRadius: '999px', color: 'white', cursor: 'pointer' }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ background: 'rgba(18, 18, 18, 0.8)', padding: '32px', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                  <div style={{ marginBottom: '20px' }}>
                    <input
                      type="text"
                      name="name"
                      placeholder="Your name"
                      required
                      style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', background: 'rgba(0, 0, 0, 0.5)', border: '1px solid #374151', color: 'white', outline: 'none' }}
                    />
                    <ValidationError field="name" errors={state.errors} style={{ color: '#ef4444', fontSize: '12px', marginTop: '8px', display: 'block' }} />
                  </div>
                  
                  <div style={{ marginBottom: '20px' }}>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email address"
                      required
                      style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', background: 'rgba(0, 0, 0, 0.5)', border: '1px solid #374151', color: 'white', outline: 'none' }}
                    />
                    <ValidationError field="email" errors={state.errors} style={{ color: '#ef4444', fontSize: '12px', marginTop: '8px', display: 'block' }} />
                  </div>
                  
                  <div style={{ marginBottom: '24px' }}>
                    <textarea
                      name="message"
                      rows={5}
                      placeholder="Tell me about your project..."
                      required
                      style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', background: 'rgba(0, 0, 0, 0.5)', border: '1px solid #374151', color: 'white', outline: 'none', resize: 'none' }}
                    ></textarea>
                    <ValidationError field="message" errors={state.errors} style={{ color: '#ef4444', fontSize: '12px', marginTop: '8px', display: 'block' }} />
                  </div>
                  
                  <button 
                    type="submit" 
                    disabled={state.submitting}
                    style={{ width: '100%', padding: '12px', background: 'linear-gradient(90deg, #3b82f6, #2563eb)', border: 'none', borderRadius: '12px', color: 'white', fontSize: '16px', fontWeight: '600', cursor: 'pointer' }}
                  >
                    {state.submitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer style={{ borderTop: '1px solid #1f2937', padding: '32px 0', textAlign: 'center' }}>
          <p style={{ color: '#9ca3af' }}>© {year} Carlosuite | AdVista Creations. All rights reserved.</p>
          <p style={{ fontSize: '12px', color: '#6b7280', marginTop: '8px' }}>Premium Visuals & Intentional Design — Powerful Branding</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginTop: '16px', fontSize: '12px', color: '#6b7280' }}>
            <span>Cinematic DNA</span>
            <span>High-End Graphics</span>
            <span>Brand Elevation</span>
          </div>
        </footer>
      </div>
    </div>
  );
}