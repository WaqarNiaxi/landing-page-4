"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { 
  FiArrowUpRight, FiLayers, FiShield, FiTarget, 
  FiZap, FiPieChart, FiSettings, FiGlobe, FiCheck 
} from 'react-icons/fi';
import { RiDashboardFill, RiNodeTree } from 'react-icons/ri';

// --- TYPES ---
interface Partner {
  name: string;
  logo: string;
}

interface FeatureDetail {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

// --- DATA ---
const partners: Partner[] = [
  { name: "Alea", logo: "/partners/alea.webp" },
  { name: "GeoComply", logo: "/partners/geocomply.png" },
  { name: "AWS", logo: "/partners/aws.png" },
  { name: "Chargebacks911", logo: "/partners/chargebacks911.svg" },
  { name: "Finix", logo: "/partners/Finix.png" },
  { name: "Hacksaw", logo: "/partners/hacksaw.png" },
  { name: "Pragmatic", logo: "/partners/pragmatic.png" },
];

const mainFeatures: FeatureDetail[] = [
  { id: "01", title: "Casino Management", description: "Effortlessly control providers and game categories.", icon: <FiLayers /> },
  { id: "02", title: "KYC Modules", description: "Integrated identity verification tailored to your jurisdiction.", icon: <FiShield /> },
  { id: "03", title: "Bonus Engine", description: "Advanced tools to manage and trigger player rewards.", icon: <FiZap /> },
  { id: "04", title: "CRM/CMS", description: "Full control over player relationships and site content.", icon: <RiNodeTree /> },
];

// --- COMPONENTS ---

export default function KineticLanding() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div ref={containerRef} className="bg-dark text-white selection:bg-accent selection:text-dark">
      
      {/* 1. KINETIC SCROLL PROGRESS */}
          <motion.div as="div" 
        className="fixed top-0 left-0 right-0 h-1 bg-accent z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* 2. SPLIT HERO SECTION */}
      <section className="min-h-screen flex flex-col lg:flex-row relative">
        <div className="lg:w-1/2 flex flex-col justify-center px-8 md:px-20 py-32 bg-dark">
          <motion.div as="div"

            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-8 text-accent">
              <div className="w-12 h-[1px] bg-accent" />
              <span className="text-xs font-black uppercase tracking-[0.4em]">
                <Image
            src="/logo.svg"
            alt={`Brand logo`}
            width={200}
            height={100}
            className="object-contain"
            sizes="(max-width: 768px) 144px, 176px"
          />

              </span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter">
              SHAPING <br />
              THE <span className="text-primary">FUTURE</span> <br />
              TOGETHER.
            </h1>
            <p className="text-lg text-white/50 max-w-md mb-12 leading-relaxed font-medium">
              Revolutionise no-money casino experiences and unlock next-level performance with our unmatched turnkey software.
            </p>
            <div className="flex flex-wrap gap-6">
              <button className="bg-accent text-dark px-10 py-5 rounded-sm font-black text-sm uppercase tracking-widest hover:bg-white transition-colors">
                Book A Demo
              </button>
              <div className="flex items-center gap-4 group cursor-pointer">
                <span className="text-xs font-bold uppercase tracking-widest group-hover:text-accent transition-colors">See the Tech</span>
                <FiArrowUpRight className="text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={20} />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Hero Visual Side */}
        <div className="lg:w-1/2 bg-secondary/20 relative overflow-hidden border-l border-white/5">
           <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-full h-full">
                {/* Abstract Kinetic Grid Background */}
                <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border-[1px] border-accent/20 rounded-full animate-[spin_20s_linear_infinite]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] border-[1px] border-primary/20 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                <RiDashboardFill size={200} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-accent opacity-20" />
              </div>
           </div>
        </div>
      </section>

      {/* 3. INFINITE LOGO MARQUEE */}
      {/* 3. INFINITE LOGO MARQUEE (IMAGE VERSION) */}
<div className="py-16 bg-white flex overflow-hidden border-y border-dark/5">
  {/* We double the array to ensure a seamless infinite loop */}
  <div className="flex animate-marquee whitespace-nowrap gap-24 items-center">
    {[...partners, ...partners].map((p, i) => (
      <div 
        key={`${p.name}-${i}`} 
        className="flex items-center gap-12 group cursor-crosshair"
      >
        {/* Kinetic Separator Dot */}
        <div className="w-2 h-2 bg-primary/20 rounded-full group-hover:bg-accent group-hover:scale-150 transition-all duration-500" />
        
        {/* Logo Container */}
        <div className="relative h-12 w-36 md:h-14 md:w-44 transition-all duration-700 filter grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110">
          <Image
            src={p.logo}
            alt={`${p.name} Brand Partner`}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 144px, 176px"
          />
        </div>
      </div>
    ))}
  </div>
</div>

      {/* 4. TECHNICAL FEATURES (BLUEPRINT STYLE) */}
      <section className="py-32 px-8 md:px-20 bg-dark relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-5">
              <h2 className="text-accent font-bold text-xs tracking-[0.5em] uppercase mb-6 italic">Precision Engineering</h2>
              <h3 className="text-4xl md:text-5xl font-black uppercase leading-[1.1] mb-12">
                Effortless Business <br /> Management Tools
              </h3>
              <div className="space-y-4">
                {mainFeatures.map((feat) => (
                  <div key={feat.id} className="group p-6 border-b border-white/10 hover:bg-white/5 transition-all">
                    <div className="flex items-start gap-6">
                      <span className="text-xs font-black text-accent opacity-40">{feat.id}</span>
                      <div>
                        <h4 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">{feat.title}</h4>
                        <p className="text-sm text-white/50 leading-relaxed">{feat.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="lg:col-span-7 relative flex items-center">
                <div className="grid grid-cols-2 gap-4 w-full">
                  <div className="aspect-square bg-white/5 rounded-2xl flex flex-col justify-end p-8 hover:bg-primary/20 transition-all group">
                    <FiSettings className="text-accent mb-4 group-hover:rotate-90 transition-transform duration-500" size={32} />
                    <span className="font-black text-xl">CMS/CRM</span>
                  </div>
                  <div className="aspect-square bg-primary rounded-2xl flex flex-col justify-end p-8 translate-y-12">
                    <FiPieChart className="text-white mb-4" size={32} />
                    <span className="font-black text-xl">Analytics</span>
                  </div>
                  <div className="aspect-square bg-accent rounded-2xl flex flex-col justify-end p-8 text-dark -translate-y-12">
                    <FiShield className="mb-4" size={32} />
                    <span className="font-black text-xl">Anti-Fraud</span>
                  </div>
                  <div className="aspect-square bg-secondary rounded-2xl flex flex-col justify-end p-8">
                    <FiGlobe className="text-accent mb-4" size={32} />
                    <span className="font-black text-xl">Distribution</span>
                  </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. "THAT'S NOT ALL" - KINETIC GRID */}
      <section className="py-32 bg-white text-dark rounded-t-[60px]">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">Unmatched Power.</h2>
            <p className="font-bold opacity-40 uppercase tracking-[0.3em] text-xs underline decoration-primary decoration-4">GAMMASWEEP OFFERS YOU SO MUCH MORE</p>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-dark/10 border border-dark/10">
            <FeatureCell title="Admin Dashboards" icon={<RiDashboardFill />} />
            <FeatureCell title="Staff Management" icon={<FiUsers />} />
            <FeatureCell title="Anti-Fraud Systems" icon={<FiShield />} />
            <FeatureCell title="Email Templates" icon={<FiMail />} />
            <FeatureCell title="Coin Packages" icon={<FiZap />} />
            <FeatureCell title="Transaction History" icon={<FiActivity />} />
          </div>
        </div>
      </section>

      {/* 6. FAQ - TECHNICAL LIST */}
      <section className="py-32 bg-white text-dark">
        <div className="max-w-4xl mx-auto px-8">
           <div className="mb-20">
              <h2 className="text-5xl font-black uppercase tracking-tighter mb-4">FAQ<span className="text-primary">.</span></h2>
              <div className="h-1 w-20 bg-primary" />
           </div>
           <div className="space-y-12">
             <TechnicalFAQ 
               q="Is deployment time-intensive?" 
               a="GammaSweep is a ready-to-launch platform. Deployment takes only a few weeks from vision to launch." 
             />
             <TechnicalFAQ 
               q="Can we customize our brand identity?" 
               a="Absolutely. We support full UI/UX customizations and brand moulding for your business needs." 
             />
             <TechnicalFAQ 
               q="Are 3rd party integrations possible?" 
               a="Yes, we support seamless integration for payment gateways, KYC modules, and external game providers." 
             />
           </div>
        </div>
      </section>

      {/* 7. CTA - THE COMMAND FOOTER */}
      <footer className="bg-dark text-white pt-32 pb-16 px-8 md:px-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-20 mb-32">
            <div className="lg:w-1/2">
              <h2 className="text-5xl md:text-7xl font-black uppercase leading-[0.9] mb-12">
                READY TO START A <span className="text-accent italic">CONVERSATION?</span>
              </h2>
              <button className="group flex items-center gap-6 text-2xl font-black uppercase tracking-widest hover:text-accent transition-all">
                Reach Out Now <div className="p-4 bg-accent text-dark rounded-full group-hover:scale-110 transition-transform"><FiArrowUpRight /></div>
              </button>
            </div>
            <div className="lg:w-1/3 grid grid-cols-2 gap-12">
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-white/30 mb-6">Service Areas</p>
                <ul className="text-sm font-bold space-y-3">
                  <li>Washington</li>
                  <li>New Jersey</li>
                  <li>California</li>
                  <li>Illinois</li>
                </ul>
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-white/30 mb-6">Quick Links</p>
                <ul className="text-sm font-bold space-y-3">
                  <li>About Us</li>
                  <li>Case Studies</li>
                  <li>ISO Compliance</li>
                  <li>Blog</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/5 text-[10px] font-black uppercase tracking-[0.5em] text-white/20">
            <p>© 2026 GammaSweep // All Rights Reserved</p>
            <p>Las Vegas // Riga // Remote</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- SUB-COMPONENTS ---

function FeatureCell({ title, icon }: { title: string, icon: React.ReactNode }) {
  return (
    <div className="bg-white p-12 hover:bg-bg-light transition-all flex flex-col items-center text-center group">
      <div className="text-4xl mb-6 text-primary group-hover:scale-110 group-hover:text-accent transition-all duration-500">{icon}</div>
      <span className="font-black text-sm uppercase tracking-widest">{title}</span>
    </div>
  );
}

function TechnicalFAQ({ q, a }: { q: string, a: string }) {
  return (
    <div className="flex flex-col md:flex-row gap-8 items-start">
      <div className="md:w-1/3">
        <h4 className="font-black text-sm uppercase tracking-widest leading-relaxed">{q}</h4>
      </div>
      <div className="md:w-2/3">
        <p className="text-sm opacity-60 font-medium leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

// --- ADD TO YOUR CSS ---
// @keyframes marquee {
//   0% { transform: translateX(0); }
//   100% { transform: translateX(-50%); }
// }
// .animate-marquee {
//   animation: marquee 25s linear infinite;
// }

import { FiUsers, FiMail, FiActivity } from 'react-icons/fi';