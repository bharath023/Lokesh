import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Props {
  activeMode: 'sevartha' | 'lokartha';
}

export const DualEngineCanvas: React.FC<Props> = ({ activeMode }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef(activeMode);
  modeRef.current = activeMode;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const w = container.clientWidth || 380;
    const h = container.clientHeight || 320;
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    camera.position.set(0, 0.6, 6.2);

    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambient);
    const l1 = new THREE.PointLight(0x2dd4bf, 22, 20);
    l1.position.set(-3, 2, 3);
    scene.add(l1);
    const l2 = new THREE.PointLight(0x38bdf8, 22, 20);
    l2.position.set(3, -2, 3);
    scene.add(l2);

    // Intertwined TorusKnot representing Offer <-> Require duality
    const knotGeo = new THREE.TorusKnotGeometry(1.35, 0.32, 160, 24, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0x2dd4bf,
      emissive: 0x0f766e,
      emissiveIntensity: 0.7,
      metalness: 0.55,
      roughness: 0.18,
      wireframe: false,
    });
    const knot = new THREE.Mesh(knotGeo, knotMat);
    scene.add(knot);

    // Outer Trust Buffer Ring (Bot + Human)
    const bufferGeo = new THREE.TorusGeometry(2.3, 0.045, 16, 96);
    const bufferMat = new THREE.MeshBasicMaterial({
      color: 0xf5b041,
      transparent: true,
      opacity: 0.75,
    });
    const bufferRing = new THREE.Mesh(bufferGeo, bufferMat);
    bufferRing.rotation.x = Math.PI * 0.35;
    scene.add(bufferRing);

    const handleResize = () => {
      if (!container) return;
      const cw = container.clientWidth || 380;
      const ch = container.clientHeight || 320;
      camera.aspect = cw / ch;
      camera.updateProjectionMatrix();
      renderer.setSize(cw, ch);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    const sevarthaCol = new THREE.Color('#2DD4BF');
    const sevarthaEm = new THREE.Color('#0F766E');
    const lokarthaCol = new THREE.Color('#38BDF8');
    const lokarthaEm = new THREE.Color('#1D4ED8');

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const isSevartha = modeRef.current === 'sevartha';
      knotMat.color.lerp(isSevartha ? sevarthaCol : lokarthaCol, 0.08);
      knotMat.emissive.lerp(isSevartha ? sevarthaEm : lokarthaEm, 0.08);

      knot.rotation.y = t * 0.45;
      knot.rotation.x = Math.sin(t * 0.35) * 0.3;
      bufferRing.rotation.z = -t * 0.6;
      bufferRing.rotation.y = Math.cos(t * 0.4) * 0.25;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="w-full h-[280px] sm:h-[320px]" />;
};
