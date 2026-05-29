"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Projects() {
  const handleTilt = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  };

  const resetTilt = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const card = e.currentTarget;
    card.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`;
  };

  useEffect(() => {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('opacity-100', 'translate-y-0');
                entry.target.classList.remove('opacity-0', 'translate-y-10');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.project-card').forEach(card => {
        card.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-10');
        observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="pt-32 pb-40 px-6 md:px-20 max-w-7xl mx-auto">
      {/* Projects Section Header */}
      <section className="mb-20 text-center md:text-left">
        <div className="inline-block px-3 py-1 rounded-full border border-secondary-fixed-dim/30 text-secondary-fixed-dim font-label-sm text-label-sm mb-4">
            PORTFOLIO
        </div>
        <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg tracking-tighter text-on-surface uppercase mb-4">
            FEATURED PROJECTS
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            A curated selection of high-fidelity 3D environments, digital interactive experiences, and full-stack technical demonstrations.
        </p>
      </section>

      {/* Projects Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 perspective-1000">
        
        {/* Project Card 1: Large */}
        <div className="md:col-span-8 group relative project-card" onMouseLeave={resetTilt} onMouseMove={handleTilt}>
          <div className="glass-card rounded-xl overflow-hidden h-[500px] flex flex-col neon-glow">
            <div className="h-2/3 overflow-hidden relative">
              <img alt="Cyberpunk 3D Dashboard" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCppXh3wTZu8T2yZv4Ha0u3-1EgXS8ftuG6GJGEOvVMQK7d5lev07v8r7duejPeH44Pg2QqXO-cbS9nf-e36PxLQup4mxE4x4yJkfbVUCDdXcM8Mpq4iBoMFM8BwlfjQ-QhygvNn2iO00NqkH7YnnWtvfN5NNWtkvm2HR9GKlnpMq-_2VtAdBSdzi0cNvyo6O47sy69O7_9tsffOnfV99GTR6LSONBqWJZOiqIogEq0fdwbteJUKdeXSVhooYX3FnzRjJ88Fuxzqg" />
            </div>
            <div className="p-8 flex flex-col justify-between flex-grow">
              <div>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-0.5 rounded-full border border-primary-fixed-dim/40 text-primary-fixed-dim font-label-sm text-label-sm uppercase">React</span>
                  <span className="px-3 py-0.5 rounded-full border border-primary-fixed-dim/40 text-primary-fixed-dim font-label-sm text-label-sm uppercase">Three.js</span>
                  <span className="px-3 py-0.5 rounded-full border border-primary-fixed-dim/40 text-primary-fixed-dim font-label-sm text-label-sm uppercase">Tailwind</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Neon Engine v2.0</h3>
              </div>
              <Link href="#" className="flex items-center gap-2 text-primary-fixed-dim font-label-md text-label-md group/link">
                  VIEW PROJECT 
                  <span className="material-symbols-outlined transition-transform group-hover/link:translate-x-1">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Project Card 2: Small */}
        <div className="md:col-span-4 group relative project-card" onMouseLeave={resetTilt} onMouseMove={handleTilt}>
          <div className="glass-card rounded-xl overflow-hidden h-[500px] flex flex-col neon-glow">
            <div className="h-1/2 overflow-hidden relative">
              <img alt="Abstract AI Visualization" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtTpHdqmu_D9idSq8lxcFwh5M2ile4HHzMdFgNX7_2OV_TTbEAZYWU2vaNiIFac2irzEoxQGSPn7LCSccOteXolebZWcYtOwdqetsvhonx6OZ9LXHFcOUycLkiE5q8cVvLQCnAW46fI4y_vZr6wCXYo62b_tB3PnUmWtpQuohECCBOX4FvQVGVD4eYJZ3L9wlPoG7vMNqUDTIPmPnQ_Lt2YNYvi8RnBoqf6sQfiM09eSCmIie09hzQAm0X9EwqnpoJRKJNDzRrxw" />
            </div>
            <div className="p-8 flex flex-col justify-between flex-grow">
              <div>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-0.5 rounded-full border border-secondary-fixed-dim/40 text-secondary-fixed-dim font-label-sm text-label-sm uppercase">AI</span>
                  <span className="px-3 py-0.5 rounded-full border border-secondary-fixed-dim/40 text-secondary-fixed-dim font-label-sm text-label-sm uppercase">Python</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Neural Nexus</h3>
              </div>
              <Link href="#" className="flex items-center gap-2 text-primary-fixed-dim font-label-md text-label-md group/link">
                  EXPLORE 
                  <span className="material-symbols-outlined transition-transform group-hover/link:translate-x-1">open_in_new</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Project Card 3: Small */}
        <div className="md:col-span-4 group relative project-card" onMouseLeave={resetTilt} onMouseMove={handleTilt}>
          <div className="glass-card rounded-xl overflow-hidden h-[500px] flex flex-col neon-glow">
            <div className="h-1/2 overflow-hidden relative">
              <img alt="Collaborative Platform UI" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBaRb3ItPazJDCuwWD_nsHhFYpqssy0oIz6SSI9ski1dQKpno5GV0nP2lE6qWr5p031aOStfgd3f5oKBAcKWid2qbFti55fNugaWcHUtFkzQDUdbFThKK4bkJ3yGyVwIkNNCFrBa7616trwk2ClOX0VgoGO_yUW4268LShfkx1A3C_QmMhux-Obm2kSOIqXiyyYfrDpwXlvKrvyc23egOGi0vOnO9to8rkbk2vMUmQbPqeOyu4A3BrKUaxVrI0gmWDv6wt8zu51FQ" />
            </div>
            <div className="p-8 flex flex-col justify-between flex-grow">
              <div>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-0.5 rounded-full border border-primary-fixed-dim/40 text-primary-fixed-dim font-label-sm text-label-sm uppercase">Node.js</span>
                  <span className="px-3 py-0.5 rounded-full border border-primary-fixed-dim/40 text-primary-fixed-dim font-label-sm text-label-sm uppercase">Socket.io</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Synchro Hub</h3>
              </div>
              <Link href="#" className="flex items-center gap-2 text-primary-fixed-dim font-label-md text-label-md group/link">
                  VIEW CASE 
                  <span className="material-symbols-outlined transition-transform group-hover/link:translate-x-1">article</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Project Card 4: Large */}
        <div className="md:col-span-8 group relative project-card" onMouseLeave={resetTilt} onMouseMove={handleTilt}>
          <div className="glass-card rounded-xl overflow-hidden h-[500px] flex flex-col neon-glow">
            <div className="h-2/3 overflow-hidden relative">
              <img alt="Data Network Visualization" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxENC4mPwxupmUt0_Eeh807OYnid4DX60USAdeDwvSUuu-BLS8uzmxeoasq5vFhGUnmwfE0tb0zmdR6JbCnKv60DQWpSWaRoYotsE8Dsvu8z7ZRiFYuZuyFKe6KBADqWbtZfgqS9lbcpZH5Hc_IE42IDHIE-WMptZ78vUz-FEkSAfpkN4uwjzXO_IlXSTdHTcM1J5Ewd9xEZh7qlCAPbOiyUZyNy7rdIMQ51RM4pKGN9YMWcFmxCBlB6W6YG9b-Kd_2PexkzunIw" />
            </div>
            <div className="p-8 flex flex-col justify-between flex-grow">
              <div>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-0.5 rounded-full border border-secondary-fixed-dim/40 text-secondary-fixed-dim font-label-sm text-label-sm uppercase">Next.js</span>
                  <span className="px-3 py-0.5 rounded-full border border-secondary-fixed-dim/40 text-secondary-fixed-dim font-label-sm text-label-sm uppercase">D3.js</span>
                  <span className="px-3 py-0.5 rounded-full border border-secondary-fixed-dim/40 text-secondary-fixed-dim font-label-sm text-label-sm uppercase">PostgreSQL</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Lumina Global Analytics</h3>
              </div>
              <Link href="#" className="flex items-center gap-2 text-primary-fixed-dim font-label-md text-label-md group/link">
                  VIEW PROJECT 
                  <span className="material-symbols-outlined transition-transform group-hover/link:translate-x-1">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>

      </div>

      {/* CTA Section */}
      <div className="mt-24 text-center">
        <button className="glow-button px-10 py-4 rounded-xl font-headline-md text-headline-md text-white transition-all hover:scale-105 active:scale-95">
            Start a Conversation
        </button>
      </div>
    </div>
  );
}
