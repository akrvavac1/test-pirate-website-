/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Anchor, Coins, Compass, Map, Ship, Skull } from 'lucide-react';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e4e3e0] font-serif selection:bg-[#f27d26] selection:text-black overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center p-6 border-b border-[#141414]">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#f27d26_0%,transparent_70%)] opacity-10" />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center z-10"
        >
          <div className="flex justify-center mb-6">
            <Skull className="w-16 h-16 text-[#f27d26]" strokeWidth={1.5} />
          </div>
          <h1 className="text-7xl md:text-9xl font-bold uppercase tracking-tighter leading-none mb-4">
            Pirate's <br /> <span className="text-[#f27d26]">Cove</span>
          </h1>
          <p className="text-sm uppercase tracking-[0.3em] opacity-50 mb-8">
            Est. 1715 • Digital Privateers
          </p>
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-3 bg-[#f27d26] text-black font-bold uppercase text-xs tracking-widest hover:bg-white transition-colors duration-300">
              Join the Crew
            </button>
            <button className="px-8 py-3 border border-[#e4e3e0] text-[#e4e3e0] font-bold uppercase text-xs tracking-widest hover:bg-[#e4e3e0] hover:text-black transition-all duration-300">
              View the Map
            </button>
          </div>
        </motion.div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
          <Anchor className="w-6 h-6" />
        </div>
      </section>

      {/* Features / Services */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <FeatureCard 
            icon={<Compass className="w-8 h-8" />}
            title="Navigation"
            description="Chart your course through the turbulent waters of the modern web with our expert navigators."
          />
          <FeatureCard 
            icon={<Ship className="w-8 h-8" />}
            title="The Fleet"
            description="A robust infrastructure built to withstand any storm, hosted on the legendary Cloud Run."
          />
          <FeatureCard 
            icon={<Coins className="w-8 h-8" />}
            title="The Bounty"
            description="Unlock hidden treasures and maximize your digital loot with our specialized tools."
          />
        </div>
      </section>

      {/* Editorial Section */}
      <section className="py-24 border-t border-[#141414] bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square bg-[#1a1a1a] overflow-hidden group">
            <img 
              src="https://picsum.photos/seed/pirate-ship/1200/1200" 
              alt="Pirate Ship" 
              className="object-cover w-full h-full opacity-60 group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent opacity-60" />
          </div>
          <div>
            <h2 className="text-5xl font-light italic mb-8 leading-tight">
              "The rougher the seas, <br /> the smoother we sail."
            </h2>
            <p className="text-lg opacity-70 mb-8 leading-relaxed">
              We are a collective of digital privateers, dedicated to the craft of building exceptional web experiences. Our code is our bond, and our mission is to conquer the digital frontier, one deployment at a time.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-[1px] bg-[#f27d26]" />
              <span className="text-xs uppercase tracking-widest font-bold text-[#f27d26]">Captain's Log</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-[#141414] text-center">
        <div className="flex justify-center gap-8 mb-8 opacity-50">
          <Map className="w-5 h-5 cursor-pointer hover:text-[#f27d26] transition-colors" />
          <Skull className="w-5 h-5 cursor-pointer hover:text-[#f27d26] transition-colors" />
          <Anchor className="w-5 h-5 cursor-pointer hover:text-[#f27d26] transition-colors" />
        </div>
        <p className="text-[10px] uppercase tracking-[0.5em] opacity-30">
          © 2026 Pirate's Cove • No Quarter Given
        </p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="p-8 border border-[#141414] bg-[#0f0f0f] hover:border-[#f27d26] transition-colors duration-500"
    >
      <div className="text-[#f27d26] mb-6">{icon}</div>
      <h3 className="text-xl font-bold uppercase tracking-widest mb-4">{title}</h3>
      <p className="text-sm opacity-60 leading-relaxed">{description}</p>
    </motion.div>
  );
}


