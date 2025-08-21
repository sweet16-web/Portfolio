'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ExternalLink, Github, Eye } from 'lucide-react';
import Image from 'next/image';

interface SolarSystemProjectProps {
  project: {
    id: number;
    title: string;
    category: string;
    description: string;
    image: string;
    tags: string[];
    liveUrl: string;
    githubUrl: string;
    featured: boolean;
  };
  index: number;
}

export default function SolarSystemProject({ project, index }: SolarSystemProjectProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene>();
  const rendererRef = useRef<THREE.WebGLRenderer>();
  const animationRef = useRef<number>();
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(200, 200);
    renderer.setClearColor(0x000000, 0);
    mountRef.current.appendChild(renderer.domElement);

    sceneRef.current = scene;
    rendererRef.current = renderer;

    // Create solar system
    const sunGeometry = new THREE.SphereGeometry(0.3, 32, 32);
    const sunMaterial = new THREE.MeshBasicMaterial({ 
      color: 0x7E57C2,
      transparent: true,
      opacity: 0.8
    });
    const sun = new THREE.Mesh(sunGeometry, sunMaterial);
    scene.add(sun);

    // Create planets
    const planets: THREE.Mesh[] = [];
    const planetColors = [0xB388FF, 0xFFB74D, 0x64B5F6, 0x81C784];
    
    for (let i = 0; i < 4; i++) {
      const planetGeometry = new THREE.SphereGeometry(0.1 + i * 0.02, 16, 16);
      const planetMaterial = new THREE.MeshBasicMaterial({ 
        color: planetColors[i],
        transparent: true,
        opacity: 0.7
      });
      const planet = new THREE.Mesh(planetGeometry, planetMaterial);
      planets.push(planet);
      scene.add(planet);
    }

    // Add orbital rings
    const rings: THREE.LineLoop[] = [];
    for (let i = 0; i < 4; i++) {
      const radius = 0.8 + i * 0.3;
      const ringGeometry = new THREE.RingGeometry(radius - 0.01, radius + 0.01, 32);
      const ringMaterial = new THREE.MeshBasicMaterial({ 
        color: 0x7E57C2,
        transparent: true,
        opacity: 0.2,
        side: THREE.DoubleSide
      });
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.rotation.x = Math.PI / 2;
      scene.add(ring);
    }

    camera.position.z = 3;

    // Animation
    let time = 0;
    const animate = () => {
      time += 0.01;
      
      // Rotate sun
      sun.rotation.y += 0.02;
      
      // Animate planets
      planets.forEach((planet, i) => {
        const radius = 0.8 + i * 0.3;
        const speed = 0.5 + i * 0.2;
        planet.position.x = Math.cos(time * speed) * radius;
        planet.position.z = Math.sin(time * speed) * radius;
        planet.rotation.y += 0.05;
      });

      // Scale effect on hover
      const scale = isHovered ? 1.2 : 1;
      scene.scale.setScalar(scale);

      renderer.render(scene, camera);
      animationRef.current = requestAnimationFrame(animate);
    };

    // Intersection Observer for performance
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) {
          animate();
        } else if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      },
      { threshold: 0.1 }
    );

    if (mountRef.current) {
      observer.observe(mountRef.current);
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      observer.disconnect();
      renderer.dispose();
    };
  }, [isHovered]);

  return (
    <div
      className={`group relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transition-all duration-500 hover:shadow-2xl hover:scale-105 ${
        project.featured ? 'ring-2 ring-primary/20' : ''
      }`}
      style={{ animationDelay: `${index * 100}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 3D Solar System Background */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none">
        <div 
          ref={mountRef} 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
        />
      </div>

      {/* Project Image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:blur-sm"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Overlay Actions */}
        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
          <a
            href={project.liveUrl}
            className="p-2 bg-white/90 hover:bg-white text-gray-800 rounded-full transition-colors duration-300"
            title="View Live"
          >
            <Eye size={16} />
          </a>
          <a
            href={project.githubUrl}
            className="p-2 bg-white/90 hover:bg-white text-gray-800 rounded-full transition-colors duration-300"
            title="View Code"
          >
            <Github size={16} />
          </a>
        </div>

        {/* Featured Badge */}
        {project.featured && (
          <div className="absolute top-4 left-4 bg-primary text-white text-xs px-3 py-1 rounded-full font-medium z-20">
            Featured
          </div>
        )}
      </div>

      {/* Project Info */}
      <div className="p-6 relative z-20">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Button */}
        <div className="flex justify-between items-center">
          <a
            href={project.liveUrl}
            className="inline-flex items-center text-primary hover:text-primary/80 font-medium transition-colors duration-300"
          >
            View Details
            <ExternalLink size={16} className="ml-1" />
          </a>
        </div>
      </div>
    </div>
  );
}