import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, OrbitControls, Float, Icosahedron, Octahedron, Torus } from '@react-three/drei';
import * as THREE from 'three';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import ThreeDSlider from './components/ThreeDSlider';
import Footer from './components/Footer';

function CameraRig() {
  useFrame((state) => {
    // Parallax effect
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 0.5, 0.05);

    // Scroll effect: Move camera down as user scrolls (simulating moving up through stars)
    const scrollY = window.scrollY;
    const targetY = -scrollY * 0.005; // Adjust speed factor
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY + (state.pointer.y * 0.5), 0.05);

    state.camera.lookAt(0, state.camera.position.y, 0); // Look straight ahead/parallel
  });
  return null;
}

function FloatingTech() {
  return (
    <group>
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <Icosahedron args={[1, 0]} position={[-5, 2, -5]}>
          <meshStandardMaterial color="#1DB5F3" wireframe />
        </Icosahedron>
      </Float>
      <Float speed={1.5} rotationIntensity={1.5} floatIntensity={1}>
        <Octahedron args={[1.5, 0]} position={[6, -3, -8]}>
          <meshStandardMaterial color="#0D8EC7" wireframe />
        </Octahedron>
      </Float>
      <Float speed={2.5} rotationIntensity={0.5} floatIntensity={1.5}>
        <Torus args={[1, 0.3, 16, 100]} position={[-3, -6, -10]}>
          <meshStandardMaterial color="#1DB5F3" wireframe />
        </Torus>
      </Float>
      <Float speed={1.8} rotationIntensity={1.2} floatIntensity={0.8}>
        <Icosahedron args={[0.8, 0]} position={[4, 5, -6]}>
          <meshStandardMaterial color="#0D8EC7" wireframe />
        </Icosahedron>
      </Float>
    </group>
  );
}

function App() {
  return (
    <div className="App" style={{ position: 'relative', minHeight: '100vh' }}>
      <Navbar />

      {/* Global 3D Background */}
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1, background: '#0a192f' }}>
        <Canvas camera={{ position: [0, 0, 1] }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          {/* Auto-rotating stars for "moving sky" effect */}
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          <FloatingTech />
          <CameraRig />
        </Canvas>
      </div>

      {/* Scroll Darkening Gradient Overlay - Smoother */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'linear-gradient(to bottom, rgba(7, 20, 41, 0.83) 0%, rgba(10, 25, 47, 0.38) 30%, rgba(0, 0, 0, 0.56) 70%, #000000ab 100%)',
        zIndex: -1,
        pointerEvents: 'none'
      }}></div>

      <Hero />
      <About />
      <Services />
      <ThreeDSlider />

      <Footer />
    </div>
  );
}

export default App;
