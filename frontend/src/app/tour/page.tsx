'use client';

import React, { useState } from 'react';
import { MapPin, Info, Compass, School, BookOpen, Coffee, Award, Home, Music } from 'lucide-react';

interface Hotspot {
  id: string;
  name: string;
  category: 'academics' | 'facilities' | 'sports' | 'hostels' | 'culture';
  coords: { x: number; y: number }; // Percentage offsets for SVG placement
  icon: any;
  description: string;
  details: string[];
  stats: string;
}

export default function VirtualTourPage() {
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(null);
  const [filter, setFilter] = useState<'all' | 'academics' | 'facilities' | 'sports' | 'hostels'>('all');

  const hotspots: Hotspot[] = [
    {
      id: 'h-1',
      name: 'Main Administrative & Science Block',
      category: 'academics',
      coords: { x: 22, y: 35 },
      icon: School,
      description: 'The core academic block housing Science departments, principal offices, research labs, and conference facilities.',
      details: ['AI & ML Laboratories', 'Biotechnology Research Wing', 'DST-FIST Funded PG Labs', 'Autonomous Controller Office'],
      stats: '60+ Classrooms • 14 Research Labs'
    },
    {
      id: 'h-2',
      name: 'Kalaivalar Library',
      category: 'facilities',
      coords: { x: 50, y: 25 },
      icon: BookOpen,
      description: 'A fully digitalized automated library featuring open shelf access, national journals portal, and dedicated study cabins.',
      details: ['1,20,000+ Printed Books', '10,000+ E-Journals subscription', 'Dedicated Kindle Reading Zone', 'Shibboleth Remote Authentication Portal'],
      stats: '750 Student Seating Capacity'
    },
    {
      id: 'h-3',
      name: 'Dr. GRD Sports Complex',
      category: 'sports',
      coords: { x: 78, y: 40 },
      icon: Award,
      description: 'Multi-sport infrastructure supporting competitive athletics, training nets, and physical fitness programs.',
      details: ['400m Athletic Synthetic Track', 'Indoor Wooden Badminton Stadium', 'Olympic standard Gym & Fitness Center', 'Basketball & Tennis Courts (Floodlit)'],
      stats: '5 State Tournament Hosting Arenas'
    },
    {
      id: 'h-4',
      name: 'PSG Student Hostels',
      category: 'hostels',
      coords: { x: 62, y: 75 },
      icon: Home,
      description: 'Separate premium boarding accommodation blocks for boys and girls with fully equipped mess facilities.',
      details: ['24/7 Security & CCTV', 'High-Speed Student Wi-Fi Hub', 'Common Recreation & Study Rooms', 'Steam Kitchen & Dining Halls'],
      stats: 'Capacity: 4500+ Resident Students'
    },
    {
      id: 'h-5',
      name: 'Food Court & Cafeteria',
      category: 'facilities',
      coords: { x: 42, y: 55 },
      icon: Coffee,
      description: 'Vibrant dining area with multiple certified food outlets, seating areas, and snacks stations.',
      details: ['Multi-cuisine Food Counters', 'Organic Fruits & Juice Center', 'PSG Co-operative Store Outpost', 'Nandini Dairy Booth'],
      stats: 'Cleanliness Certified by FSSAI'
    },
    {
      id: 'h-6',
      name: 'Santhanam Auditorium',
      category: 'culture',
      coords: { x: 30, y: 70 },
      icon: Music,
      description: 'Fully air-conditioned acoustic hall host for annual cultural symposiums, conferences, and placement briefings.',
      details: ['Acoustic sound design systems', 'Ultra HD LED Backdrop Panel', 'Stage green rooms & control desks', 'Annual Cascadence hosting venue'],
      stats: 'Capacity: 1200+ Seating Spaces'
    }
  ];

  const filteredHotspots = filter === 'all'
    ? hotspots
    : hotspots.filter(h => h.category === filter);

  return (
    <div className="flex-1 flex flex-col md:flex-row bg-neutral-bg min-h-[calc(100vh-80px)]">
      {/* Sidebar Control Panel */}
      <div className="w-full md:w-[380px] bg-white border-r border-gray-100 p-6 flex flex-col justify-between shadow-md shrink-0">
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1 bg-gold/15 text-psg-blue px-2.5 py-1 text-xs font-bold rounded-lg uppercase tracking-wider">
              <Compass className="h-4 w-4 text-gold animate-spin" />
              <span>Interactive Campus tour</span>
            </div>
            <h2 className="text-2xl font-black text-psg-blue">Virtual Map Explorer</h2>
            <p className="text-xs text-dark-navy/60 leading-relaxed font-semibold">
              Explore departments, residential complexes, and research facilities of PSGCAS from our visual grid. Click nodes to examine media.
            </p>
          </div>

          {/* Filter Options */}
          <div className="space-y-2">
            <span className="block text-[10px] font-bold text-dark-navy/50 uppercase tracking-wider">Filter Facilities</span>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'all', label: 'All Places' },
                { id: 'academics', label: 'Academics' },
                { id: 'facilities', label: 'Facilities' },
                { id: 'sports', label: 'Sports Complex' },
                { id: 'hostels', label: 'Residential' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setFilter(item.id as any)}
                  className={`rounded-xl px-3 py-2 text-xs font-bold text-left transition-colors ${
                    filter === item.id
                      ? 'bg-psg-blue text-white shadow-sm'
                      : 'bg-neutral-bg text-dark-navy/80 hover:bg-gray-100 border border-gray-200/50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Details Panel */}
        <div className="mt-8 border-t border-gray-100 pt-6 flex-grow flex flex-col justify-end">
          {selectedHotspot ? (
            <div className="space-y-4 animate-float">
              <div className="flex items-center gap-2">
                <div className="p-2.5 bg-psg-blue/5 text-psg-blue rounded-xl border border-psg-blue/10">
                  <selectedHotspot.icon className="h-5 w-5 text-gold" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-psg-blue leading-snug">{selectedHotspot.name}</h3>
                  <span className="text-[10px] uppercase font-bold text-gold">{selectedHotspot.category}</span>
                </div>
              </div>
              
              <p className="text-xs text-dark-navy/70 leading-relaxed">{selectedHotspot.description}</p>
              
              <div className="bg-neutral-bg rounded-2xl p-4 border border-gray-200/40">
                <span className="block text-[9px] font-bold uppercase tracking-wider text-dark-navy/40 mb-2">Key Highlights</span>
                <ul className="space-y-1.5">
                  {selectedHotspot.details.map((detail, idx) => (
                    <li key={idx} className="text-xs text-dark-navy/80 flex items-center gap-1.5 font-medium">
                      <span className="h-1.5 w-1.5 bg-gold rounded-full" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-xs font-bold text-psg-blue bg-psg-blue/5 border border-psg-blue/10 py-2 text-center rounded-xl font-mono">
                {selectedHotspot.stats}
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 text-gray-400 space-y-2">
              <Info className="h-8 w-8 text-gray-300" />
              <p className="text-xs font-medium">Click on a map node hotspot to inspect facility resources and figures.</p>
            </div>
          )}
        </div>
      </div>

      {/* Blueprint Visualizer */}
      <div className="flex-grow p-6 flex items-center justify-center bg-gray-50 relative overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-60" />
        
        {/* Map Container */}
        <div className="relative w-full max-w-[800px] aspect-[4/3] bg-dark-navy rounded-3xl border-4 border-white shadow-2xl overflow-hidden relative z-10 flex items-center justify-center">
          {/* Tech Grid Background */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:30px_30px] opacity-40" />
          
          {/* SVG Map Layout drawing lines */}
          <svg className="absolute inset-0 h-full w-full stroke-white/5 fill-none" viewBox="0 0 800 600">
            {/* Campus Pathways (Vector Design Layout) */}
            <path d="M 100 250 L 700 250 M 400 100 L 400 500 M 200 450 L 600 450" strokeWidth="6" stroke="rgba(255,255,255,0.04)" strokeDasharray="5 5" />
            <path d="M 220 350 L 500 250" strokeWidth="4" stroke="rgba(255,255,255,0.03)" />
            <path d="M 500 250 L 620 450" strokeWidth="4" stroke="rgba(255,255,255,0.03)" />
            
            {/* Labeled Zones background vectors */}
            <rect x="80" y="120" width="180" height="150" rx="12" fill="rgba(0, 85, 164, 0.15)" stroke="rgba(0, 85, 164, 0.2)" strokeWidth="1" />
            <text x="170" y="200" fill="rgba(255,255,255,0.15)" fontSize="14" fontWeight="bold" textAnchor="middle">ACADEMIC ZONE</text>

            <rect x="420" y="100" width="160" height="110" rx="12" fill="rgba(244, 180, 0, 0.05)" stroke="rgba(244, 180, 0, 0.1)" strokeWidth="1" />
            <text x="500" y="160" fill="rgba(255,255,255,0.12)" fontSize="14" fontWeight="bold" textAnchor="middle">RESOURCE HUB</text>

            <circle cx="500" cy="450" r="110" fill="rgba(255, 255, 255, 0.02)" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="1" />
            <text x="500" y="470" fill="rgba(255,255,255,0.1)" fontSize="13" fontWeight="bold" textAnchor="middle">RESIDENTIAL ZONES</text>
          </svg>

          {/* Interactive Labeled Hotspot Nodes */}
          {filteredHotspots.map((spot) => {
            const Icon = spot.icon;
            const isSelected = selectedHotspot?.id === spot.id;
            return (
              <button
                key={spot.id}
                onClick={() => setSelectedHotspot(spot)}
                className="absolute group z-20 flex flex-col items-center transition-all duration-300"
                style={{ left: `${spot.coords.x}%`, top: `${spot.coords.y}%` }}
              >
                {/* Node Ring */}
                <div className="relative flex items-center justify-center">
                  <div className={`absolute h-10 w-10 rounded-full animate-ping bg-gold/25 duration-1000 ${isSelected ? 'block' : 'hidden group-hover:block'}`} />
                  <div className={`h-11 w-11 rounded-full flex items-center justify-center shadow-lg transition-colors border ${
                    isSelected
                      ? 'bg-gold border-white text-dark-navy'
                      : 'bg-psg-blue border-gold text-gold group-hover:bg-gold group-hover:text-dark-navy'
                  }`}>
                    <Icon className="h-5 w-5 shrink-0" />
                  </div>
                </div>

                {/* Hotspot Floating Tag */}
                <div className={`mt-2 bg-dark-navy/90 backdrop-blur border text-white text-[10px] font-bold rounded-lg px-2 py-1 shadow-md whitespace-nowrap transition-all ${
                  isSelected ? 'border-gold text-gold' : 'border-white/10 text-white/90 group-hover:text-gold'
                }`}>
                  {spot.name.split(' & ')[0].split(' • ')[0]}
                </div>
              </button>
            );
          })}

          {/* Compass Rose overlay watermark */}
          <div className="absolute bottom-6 right-6 opacity-25">
            <Compass className="h-16 w-16 text-white stroke-[1]" />
          </div>
        </div>
      </div>
    </div>
  );
}
