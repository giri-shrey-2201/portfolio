"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Home() {
  useEffect(() => {
    // Micro-interaction: Scroll Parallax for floating elements
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const float1 = document.getElementById('float-1');
      const float2 = document.getElementById('float-2');
      const float3 = document.getElementById('float-3');

      if (float1) float1.style.transform = `translateY(${scrolled * 0.1}px) rotate(${scrolled * 0.05}deg)`;
      if (float2) float2.style.transform = `translateY(${scrolled * -0.15}px) rotate(${45 + scrolled * -0.02}deg)`;
      if (float3) float3.style.transform = `translateY(${scrolled * 0.05}px) scale(${1 + scrolled * 0.0005})`;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const card = e.currentTarget;
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6 md:px-20 overflow-hidden animated-mesh">
      {/* Interactive 3D Decorative Elements (Floating) */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="floating-element absolute top-[15%] left-[10%] opacity-40 blur-sm" id="float-1">
          <div className="w-24 h-24 rounded-full border border-primary-fixed-dim/30 rotate-12 flex items-center justify-center">
            <div className="w-16 h-16 border border-secondary-fixed-dim/20 rounded-lg animate-pulse"></div>
          </div>
        </div>
        <div className="floating-element absolute top-[60%] right-[12%] opacity-30" id="float-2">
          <div className="w-32 h-32 glass-card rounded-2xl rotate-45 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary-fixed-dim text-6xl opacity-50">deployed_code</span>
          </div>
        </div>
        <div className="floating-element absolute bottom-[10%] left-[20%] opacity-20 blur-md" id="float-3">
          <div className="w-64 h-64 bg-primary-container rounded-full mix-blend-screen filter blur-3xl"></div>
        </div>
      </div>

      {/* Content Canvas */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col items-center text-center">
        <div className="mb-6 py-2 px-6 rounded-full border border-white/5 bg-surface-container-low/40 backdrop-blur-md flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-primary-fixed-dim animate-ping"></span>
          <span className="font-label-sm text-label-sm text-on-surface-variant tracking-widest uppercase">Open for Innovation</span>
        </div>
        
        <h1 className="font-headline-xl text-[64px] md:text-headline-xl mb-6 bg-gradient-to-b from-primary to-primary-fixed-dim bg-clip-text text-transparent drop-shadow-2xl">
          SHREY GIRI
        </h1>
        
        <p className="font-headline-md text-headline-md md:text-headline-md text-on-surface-variant max-w-2xl mb-12 opacity-90">
          IT Student at AKGEC <span className="text-primary-fixed-dim mx-2">|</span> Future Innovator
        </p>
        
        <div className="flex flex-col md:flex-row gap-6 items-center">
          <Link href="/projects" className="glow-button bg-primary-fixed-dim text-on-primary-fixed px-10 py-5 rounded-xl font-label-md text-label-md uppercase tracking-widest flex items-center gap-3">
            View My Work
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </Link>
          <Link href="#profiles" className="px-10 py-5 rounded-xl border border-white/10 hover:border-secondary-fixed-dim/50 transition-all font-label-md text-label-md text-on-surface-variant hover:text-secondary-fixed-dim flex items-center gap-3 backdrop-blur-sm">
            Read Manifesto
            <span className="material-symbols-outlined text-[18px]">expand_more</span>
          </Link>
        </div>

        {/* Bento Preview Hint */}
        <div className="mt-32 w-full grid grid-cols-1 md:grid-cols-3 gap-6 opacity-0 translate-y-10 animate-fade-in-up">
          <div 
            className="glass-card p-8 rounded-3xl text-left hover:border-primary-fixed-dim/40 transition-all group"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <span className="material-symbols-outlined text-primary-fixed-dim mb-4 group-hover:scale-110 transition-transform">view_in_ar</span>
            <h3 className="font-headline-md text-headline-md text-primary-fixed-dim mb-2">3D Architecture</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">Designing digital dimensions where physics is only a suggestion.</p>
          </div>
          
          <div 
            className="glass-card p-8 rounded-3xl text-left hover:border-primary-fixed-dim/40 transition-all group"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <span className="material-symbols-outlined text-primary-fixed-dim mb-4 group-hover:scale-110 transition-transform">terminal</span>
            <h3 className="font-headline-md text-headline-md text-primary-fixed-dim mb-2">Systems Logic</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">Clean, robust information technology infrastructures built for scale.</p>
          </div>
          
          <div 
            className="glass-card p-8 rounded-3xl text-left hover:border-primary-fixed-dim/40 transition-all group"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <span className="material-symbols-outlined text-primary-fixed-dim mb-4 group-hover:scale-110 transition-transform">rocket_launch</span>
            <h3 className="font-headline-md text-headline-md text-primary-fixed-dim mb-2">Future Vision</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">Bridging the gap between creative artistry and technical innovation.</p>
          </div>
        </div>
      </div>
      
      {/* Spacer to push content before skills section if they scroll down */}
      <div className="h-[160px] w-full"></div>

      {/* Skills Section */}
      <section className="relative w-full max-w-7xl mx-auto px-6 md:px-20 mb-[160px]" id="skills">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          <div className="md:w-1/3">
            <h2 className="font-headline-lg text-headline-lg mb-6 text-primary-fixed-dim">Technical<br/>Mastery</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              Forging digital experiences through high-performance code and cloud architecture. My stack is focused on scalability and real-time interaction.
            </p>
          </div>
          <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            <div className="glass-card p-8 rounded-xl flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <span className="font-headline-md text-headline-md">JavaScript</span>
                <span className="font-label-md text-label-md text-primary-fixed-dim">95%</span>
              </div>
              <div className="w-full bg-white/5 h-[2px] rounded-full overflow-hidden">
                <div className="progress-line w-[95%] h-full"></div>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant">Advanced React, Node.js, and Three.js environments.</p>
            </div>
            
            <div className="glass-card p-8 rounded-xl flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <span className="font-headline-md text-headline-md">Python</span>
                <span className="font-label-md text-label-md text-primary-fixed-dim">90%</span>
              </div>
              <div className="w-full bg-white/5 h-[2px] rounded-full overflow-hidden">
                <div className="progress-line w-[90%] h-full"></div>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant">Data science, automation scripts, and Django APIs.</p>
            </div>
            
            <div className="glass-card p-8 rounded-xl flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <span className="font-headline-md text-headline-md">C++</span>
                <span className="font-label-md text-label-md text-primary-fixed-dim">85%</span>
              </div>
              <div className="w-full bg-white/5 h-[2px] rounded-full overflow-hidden">
                <div className="progress-line w-[85%] h-full"></div>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant">High-performance algorithms and competitive programming.</p>
            </div>
            
            <div className="glass-card p-8 rounded-xl flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <span className="font-headline-md text-headline-md">AWS</span>
                <span className="font-label-md text-label-md text-primary-fixed-dim">80%</span>
              </div>
              <div className="w-full bg-white/5 h-[2px] rounded-full overflow-hidden">
                <div className="progress-line w-[80%] h-full"></div>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant">Serverless deployments, S3 buckets, and EC2 scaling.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Coding Profiles Section */}
      <section id="profiles" className="w-full max-w-7xl mx-auto px-6 md:px-20 pb-20">
        <h3 className="font-headline-lg text-headline-lg mb-12 text-center text-secondary-fixed-dim">Digital Identity</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link href="#" className="glass-card group p-10 rounded-2xl flex flex-col items-center text-center gap-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-primary-fixed-dim/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <span className="material-symbols-outlined text-6xl text-primary-fixed-dim">terminal</span>
            <div>
              <h4 className="font-headline-md text-headline-md">GitHub</h4>
              <p className="font-body-md text-body-md text-on-surface-variant mt-2">Open-source contributions & portfolio projects.</p>
            </div>
            <span className="font-label-md text-label-md uppercase tracking-widest text-primary-fixed-dim group-hover:underline">View Profile</span>
          </Link>
          
          <Link href="#" className="glass-card group p-10 rounded-2xl flex flex-col items-center text-center gap-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-secondary-container/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <span className="material-symbols-outlined text-6xl text-secondary-fixed-dim">code_blocks</span>
            <div>
              <h4 className="font-headline-md text-headline-md">LeetCode</h4>
              <p className="font-body-md text-body-md text-on-surface-variant mt-2">Algorithmic efficiency and problem solving.</p>
            </div>
            <span className="font-label-md text-label-md uppercase tracking-widest text-secondary-fixed-dim group-hover:underline">View Profile</span>
          </Link>
          
          <Link href="#" className="glass-card group p-10 rounded-2xl flex flex-col items-center text-center gap-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-primary-container/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <span className="material-symbols-outlined text-6xl text-primary-fixed-dim">person_search</span>
            <div>
              <h4 className="font-headline-md text-headline-md">LinkedIn</h4>
              <p className="font-body-md text-body-md text-on-surface-variant mt-2">Professional network and achievements.</p>
            </div>
            <span className="font-label-md text-label-md uppercase tracking-widest text-primary-fixed-dim group-hover:underline">View Profile</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
