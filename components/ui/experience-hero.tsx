
"use client";

import React, { useRef, useEffect, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import { useNavigate } from 'react-router-dom';
import * as THREE from 'three';
import gsap from 'gsap';

const LiquidBackground = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
  }), []);

  useFrame((state) => {
    const { clock, mouse } = state;
    if (meshRef.current) {
      (meshRef.current.material as THREE.ShaderMaterial).uniforms.uTime.value = clock.getElapsedTime();
      (meshRef.current.material as THREE.ShaderMaterial).uniforms.uMouse.value.lerp(mouse, 0.05);
    }
  });

  return (
    <mesh ref={meshRef} scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        transparent
        uniforms={uniforms}
        vertexShader={`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`}
        fragmentShader={`
          uniform float uTime; uniform vec2 uMouse; varying vec2 vUv;
          void main() {
            vec2 uv = vUv; float t = uTime * 0.15;
            vec2 m = uMouse * 0.1;
            float color = smoothstep(0.0, 1.0, (sin(uv.x * 8.0 + t + m.x * 12.0) + sin(uv.y * 6.0 - t + m.y * 12.0)) * 0.5 + 0.5);
            gl_FragColor = vec4(mix(vec3(0.005), vec3(0.05), color), 1.0);
          }
        `}
      />
    </mesh>
  );
};

const Monolith = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.25;
    }
  });
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[13, 1]} />
        <MeshDistortMaterial color="#0a0a0a" speed={4} distort={0.4} roughness={0.05} metalness={1.0} />
      </mesh>
    </Float>
  );
};

export const ExperienceHero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(revealRef.current, 
        { filter: "blur(30px)", opacity: 0, scale: 1.02 },
        { filter: "blur(0px)", opacity: 1, scale: 1, duration: 2.2, ease: "expo.out" }
      );
      
      gsap.from(".command-cell", {
        x: 60, opacity: 0, stagger: 0.1, duration: 1.5, ease: "power4.out", delay: 1, clearProps: "all"
      });

      const handleMouseMove = (e: MouseEvent) => {
        if (!ctaRef.current) return;
        const rect = ctaRef.current.getBoundingClientRect();
        const dist = Math.hypot(e.clientX - (rect.left + rect.width / 2), e.clientY - (rect.top + rect.height / 2));
        if (dist < 150) {
          gsap.to(ctaRef.current, { x: (e.clientX - (rect.left + rect.width/2)) * 0.4, y: (e.clientY - (rect.top + rect.height/2)) * 0.4, duration: 0.6 });
        } else {
          gsap.to(ctaRef.current, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.3)" });
        }
      };
      window.addEventListener("mousemove", handleMouseMove);
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen w-full bg-[#020202] flex flex-col selection:bg-white selection:text-black overflow-hidden pt-20">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 60], fov: 35 }}>
          <ambientLight intensity={0.4} />
          <spotLight position={[50, 50, 50]} intensity={3} />
          <LiquidBackground />
          <Monolith />
        </Canvas>
      </div>

      <div ref={revealRef} className="relative z-10 w-full flex flex-col md:flex-row p-8 md:p-14 lg:p-20 min-h-[90vh] items-center md:items-stretch gap-10">
        <div className="flex-1 min-w-0 flex flex-col justify-center pb-12 md:pb-8 w-full">
          <div className="flex items-center gap-3 mb-6">
             <div className="relative w-2.5 h-2.5 bg-green-500 rounded-full">
                <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-30" />
             </div>
             <span className="font-mono text-[11px] font-bold text-white tracking-[0.2em] uppercase">SYSTEM ONLINE</span>
          </div>

          <div className="max-w-4xl lg:-translate-y-8 pr-4">
            <h1 className="text-[clamp(3rem,8vw,7.5rem)] font-black leading-[0.9] tracking-tighter text-white uppercase">
              LEAD WITH <br /> <span className="text-outline">PASSION.</span>
            </h1>
             <h1 className="text-[clamp(3rem,8vw,7.5rem)] font-black leading-[0.9] tracking-tighter text-white uppercase mt-2">
              PROTECT WITH <br /> <span className="text-outline">PRECISION.</span>
            </h1>
            <p className="mt-8 font-mono text-[11px] text-white/60 uppercase tracking-[0.2em] max-w-lg leading-relaxed border-l-2 border-white/20 pl-4">
              Next-Gen Legal and Compliance Services for India’s Boldest Entrepreneurs. 
            </p>
          </div>
          
          <button ref={ctaRef} onClick={() => navigate('/apply-license')} className="w-fit flex items-center gap-6 group mt-12 lg:-translate-y-0">
             <div className="w-14 h-14 rounded-full border border-white/15 flex items-center justify-center group-hover:bg-white transition-all duration-500 overflow-hidden relative bg-black/50 backdrop-blur-sm">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="group-hover:stroke-black stroke-white transition-colors duration-500 relative z-10">
                  <path d="M7 17L17 7M17 7H8M17 7V16" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
             </div>
             <span className="font-mono text-[11px] font-bold text-white uppercase tracking-[0.2em]">Start Application</span>
          </button>
        </div>

        {/* Right Side Deck */}
        <div className="w-full md:w-72 lg:w-80 flex-shrink-0 flex flex-col gap-4 justify-center z-20 mt-10 md:mt-0">
          {[
            { id: "001", title: "SUPPORT STATUS", val: "Online", type: "progress" },
            { id: "002", title: "TRACKING", val: "Real-time", type: "text" },
            { id: "003", title: "EXPERTISE", val: "FSSAI / Legal", type: "data" }
          ].map((item) => (
            <div key={item.id} className="command-cell glass-panel p-6 block opacity-1">
              <span className="font-mono text-[9px] text-white/25 uppercase tracking-widest block mb-3">{item.id} // {item.title}</span>
              {item.type === "progress" ? (
                <div className="flex justify-between items-end mt-2">
                  <h4 className="text-2xl font-bold text-white tracking-tighter">{item.val}</h4>
                  <div className="flex items-center gap-2">
                     <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                     <span className="text-[10px] text-green-500 font-mono">ACTIVE</span>
                  </div>
                </div>
              ) : item.type === "data" ? (
                 <div className="mt-2">
                     <h4 className="text-2xl font-bold text-white tracking-tighter">{item.val}</h4>
                     <p className="text-[10px] text-white/50 font-mono mt-1">24hr Turnaround</p>
                 </div>
              ) : (
                <div className="mt-2">
                     <h4 className="text-2xl font-bold text-white tracking-tighter">{item.val}</h4>
                     <p className="text-[10px] text-white/50 font-mono mt-1">Instant Updates</p>
                 </div>
              )}
            </div>
          ))}
          
          <div className="command-cell glass-panel p-6 mt-4">
             <h3 className="text-xs font-bold text-white/90 uppercase tracking-widest mb-2">Have a Tracking ID?</h3>
             <input 
                type="text" 
                placeholder="Enter Track ID" 
                className="w-full bg-white/5 border border-white/10 p-2 text-xs text-white font-mono placeholder:text-white/20 focus:outline-none focus:border-white/40 transition-colors mb-2"
                onKeyDown={(e) => {
                   if(e.key === 'Enter') navigate('/track');
                }}
             />
             <button onClick={() => navigate('/track')} className="w-full bg-white text-black text-[10px] font-bold uppercase py-2 hover:bg-gray-200 transition-colors">Track Status</button>
          </div>
        </div>
      </div>
    </section>
  );
};
