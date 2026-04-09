"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars, Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";
import Link from "next/link";

function FloatingGeometry() {
  const meshRef = useRef<THREE.Group>(null);
  const meshRef2 = useRef<THREE.Group>(null);
  const meshRef3 = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(t / 4) / 2;
      meshRef.current.rotation.x = Math.cos(t / 4) / 2;
    }
    if (meshRef2.current) {
      meshRef2.current.rotation.y = t * 0.2;
      meshRef2.current.rotation.x = t * 0.1;
    }
    if (meshRef3.current) {
      meshRef3.current.rotation.y = -t * 0.3;
      meshRef3.current.rotation.x = Math.sin(t / 2);
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <Environment preset="city" />
      
      <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
        <group ref={meshRef} position={[2, 0, -2]}>
          <mesh>
            <torusKnotGeometry args={[1, 0.3, 128, 32]} />
            <meshStandardMaterial
              color="#b026ff"
              roughness={0.1}
              metalness={0.8}
              envMapIntensity={2}
            />
          </mesh>
        </group>
      </Float>

      <Float speed={2} rotationIntensity={2} floatIntensity={2}>
        <group ref={meshRef2} position={[-3, 1, -1]}>
          <mesh>
            <icosahedronGeometry args={[0.8, 0]} />
            <meshStandardMaterial
              color="#0ff"
              roughness={0.2}
              metalness={0.7}
              wireframe
            />
          </mesh>
        </group>
      </Float>

      <Float speed={1} rotationIntensity={0.5} floatIntensity={1}>
        <group ref={meshRef3} position={[0, -2, -3]}>
          <mesh>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#ffffff"
              roughness={0.3}
              metalness={0.5}
            />
          </mesh>
        </group>
      </Float>

      <ContactShadows position={[0, -3.5, 0]} opacity={0.4} scale={20} blur={2} far={4} />
    </>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          <FloatingGeometry />
        </Canvas>
      </div>

      {/* Content overlay */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 flex flex-col items-start justify-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="pointer-events-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-4 inline-block px-4 py-1.5 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 backdrop-blur-md"
          >
            <span className="text-brand-cyan text-sm font-medium tracking-wide">
              Hello, I am
            </span>
          </motion.div>
          
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4 leading-tight">
            Venu <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-white to-brand-purple">
              Dindigala
            </span>
          </h1>

          <h2 className="text-xl md:text-3xl font-medium text-foreground/80 mb-6 max-w-2xl leading-relaxed">
            Senior Front-End Developer <br />
            <span className="text-lg md:text-xl font-normal text-foreground/60">
              Engineering scalable, high-performance, and immersive web experiences.
            </span>
          </h2>

          <div className="flex items-center gap-4 mt-8">
            <Link
              href="#projects"
              className="px-8 py-4 rounded-full bg-foreground text-brand-dark font-medium hover:scale-105 transition-transform"
            >
              View Work
            </Link>
            <Link
              href="#contact"
              className="px-8 py-4 rounded-full glass-panel font-medium hover:bg-white/10 transition-colors"
            >
              Contact Me
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 z-10 pointer-events-none">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-gradient-to-b from-foreground to-transparent"
        />
      </div>
    </section>
  );
}
