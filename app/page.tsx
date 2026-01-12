"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Play, Info, TrendingUp, Monitor, Tv, Film, Search, Bell, User } from 'lucide-react';

export default function CyberStream() {
  const movies = [
    { id: 1, title: "Neon City 2099", img: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=800" },
    { id: 2, title: "Cyber Protocol", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800" },
    { id: 3, title: "Digital Void", img: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=800" },
    { id: 4, title: "Infinite Loop", img: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=800" },
  ];

  return (
    <main className="flex min-h-screen">
      {/* 1. Glassmorphism Sidebar (Desktop) */}
      <aside className="hidden lg:flex w-24 flex-col items-center py-10 gap-10 border-r border-white/5 bg-black/40 backdrop-blur-xl">
        <div className="w-12 h-12 bg-[#00f3ff] rounded-2xl flex items-center justify-center text-black font-black shadow-[0_0_20px_rgba(0,243,255,0.4)]">C</div>
        <div className="flex flex-col gap-8 text-zinc-500">
          <TrendingUp className="hover:text-[#00f3ff] cursor-pointer transition-colors" />
          <Monitor className="hover:text-[#00f3ff] cursor-pointer transition-colors" />
          <Tv className="hover:text-[#00f3ff] cursor-pointer transition-colors" />
          <Film className="hover:text-[#00f3ff] cursor-pointer transition-colors" />
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="p-6 md:px-10 flex justify-between items-center bg-gradient-to-b from-black/60 to-transparent">
          <div className="flex items-center gap-6">
            <h1 className="lg:hidden text-xl font-black text-[#00f3ff]">CYBER</h1>
            <div className="hidden md:flex items-center gap-4 px-4 py-2 bg-white/5 rounded-full border border-white/10">
              <Search size={18} className="text-zinc-400" />
              <input type="text" placeholder="Search universe..." className="bg-transparent outline-none text-sm w-48" />
            </div>
          </div>
          <div className="flex items-center gap-6">
            <Bell size={20} className="text-zinc-400" />
            <div className="w-10 h-10 rounded-full border border-[#00f3ff]/40 p-1">
              <div className="w-full h-full bg-zinc-800 rounded-full flex items-center justify-center"><User size={20}/></div>
            </div>
          </div>
        </header>

        {/* Hero Banner */}
        <section className="px-6 md:px-10 py-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative h-[450px] rounded-[2.5rem] overflow-hidden group shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?q=80&w=2000" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              alt="Featured"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020205] via-[#020205]/40 to-transparent p-10 flex flex-col justify-end gap-4">
              <span className="px-4 py-1 bg-[#bc13fe] text-[10px] font-black uppercase tracking-widest w-fit rounded-full">New Release</span>
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">Blade Runner: <br/><span className="text-[#00f3ff]">Protocol</span></h2>
              <div className="flex gap-4 mt-4">
                <button className="px-8 py-3 bg-[#00f3ff] text-black font-black uppercase text-xs rounded-xl flex items-center gap-2 shadow-[0_0_20px_rgba(0,243,255,0.4)] hover:brightness-110">
                  <Play size={18} fill="black" /> Play Now
                </button>
                <button className="px-8 py-3 bg-white/10 backdrop-blur-md border border-white/10 text-white font-black uppercase text-xs rounded-xl flex items-center gap-2 hover:bg-white/20">
                  <Info size={18} /> Details
                </button>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Movie Grid */}
        <section className="px-6 md:px-10 py-10 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-[#00f3ff]">Trending in Sector-7</h3>
            <span className="text-[10px] text-zinc-500 font-bold uppercase cursor-pointer hover:text-white transition-colors">View All</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
            {movies.map((movie) => (
              <motion.div 
                whileHover={{ y: -10 }}
                key={movie.id} 
                className="group cursor-pointer space-y-3"
              >
                <div className="aspect-video rounded-2xl overflow-hidden cyber-glass relative">
                  <img src={movie.img} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all" alt={movie.title} />
                  <div className="absolute inset-0 bg-[#00f3ff]/10 opacity-0 group-hover:opacity-100 transition-all" />
                </div>
                <p className="text-xs font-bold uppercase tracking-widest group-hover:text-[#00f3ff] transition-colors">{movie.title}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}