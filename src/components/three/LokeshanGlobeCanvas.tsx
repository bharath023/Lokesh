import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

interface Props {
  activeSiloIndex: number;
  activeNodeIndex: number;
}

export const LokeshanGlobeCanvas: React.FC<Props> = ({
  activeSiloIndex,
  activeNodeIndex,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeNodeRef = useRef(activeNodeIndex);
  activeNodeRef.current = activeNodeIndex;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 420;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 2.2, 9.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.6;

    const ambient = new THREE.AmbientLight(0xe2e8f0, 0.7);
    scene.add(ambient);
    const point = new THREE.PointLight(0x38bdf8, 25, 30);
    point.position.set(5, 5, 6);
    scene.add(point);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // Core dark sphere
    const sphereGeo = new THREE.SphereGeometry(2.65, 48, 48);
    const sphereMat = new THREE.MeshPhongMaterial({
      color: 0x071024,
      emissive: 0x040b18,
      shininess: 35,
      transparent: true,
      opacity: 0.92,
    });
    globeGroup.add(new THREE.Mesh(sphereGeo, sphereMat));

    // Geodesic wireframe lattice
    const wireGeo = new THREE.IcosahedronGeometry(2.7, 3);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

    // DIGIPIN orbital latitude grids
    [0, 0.5, -0.5].forEach((yOff, i) => {
      const r = Math.sqrt(Math.max(0.1, 2.74 * 2.74 - yOff * yOff));
      const ringGeo = new THREE.TorusGeometry(r, 0.012, 8, 96);
      const ringMat = new THREE.MeshBasicMaterial({
        color: i === 0 ? 0xf5b041 : 0x2dd4bf,
        transparent: true,
        opacity: 0.35,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = yOff;
      globeGroup.add(ring);
    });

    // Helper: lat/lon to 3D point on sphere
    const latLonToVec3 = (lat: number, lon: number, radius: number) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      return new THREE.Vector3(
        -(radius * Math.sin(phi) * Math.cos(theta)),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
      );
    };

    // Sample geographic DIGIPIN/LOKESHAN coordinates (Karnataka/India + Global Diaspora)
    const geoPoints = [
      { lat: 12.55, lon: 77.42, color: 0x2dd4bf }, // Kanakapura Thanda
      { lat: 12.92, lon: 77.58, color: 0x38bdf8 }, // Bengaluru Ward 154
      { lat: 12.52, lon: 76.89, color: 0xf5b041 }, // Mandya Agri-Corridor
      { lat: 37.38, lon: -122.08, color: 0xec4899 }, // Global Diaspora USA
      { lat: 28.61, lon: 77.2, color: 0xf5b041 }, // New Delhi National Hub
      { lat: 19.07, lon: 72.87, color: 0x38bdf8 }, // Mumbai
      { lat: 51.5, lon: -0.12, color: 0xa855f7 }, // London Diaspora
      { lat: 1.35, lon: 103.81, color: 0x2dd4bf }, // Singapore Diaspora
    ];

    const beaconMeshes: THREE.Mesh[] = [];
    const vecs = geoPoints.map((p) => latLonToVec3(p.lat, p.lon, 2.75));

    vecs.forEach((v, idx) => {
      const col = geoPoints[idx].color;
      const bGeo = new THREE.SphereGeometry(idx < 4 ? 0.085 : 0.055, 16, 16);
      const bMat = new THREE.MeshBasicMaterial({ color: col });
      const beacon = new THREE.Mesh(bGeo, bMat);
      beacon.position.copy(v);
      globeGroup.add(beacon);
      beaconMeshes.push(beacon);
    });

    // Curved data arcs connecting India hubs & Global Diaspora
    const arcPairs = [
      [0, 1],
      [1, 2],
      [1, 4],
      [4, 5],
      [1, 3],
      [4, 6],
      [1, 7],
    ];

    arcPairs.forEach(([a, b], i) => {
      const start = vecs[a];
      const end = vecs[b];
      const mid = start.clone().add(end).multiplyScalar(0.5);
      const dist = start.distanceTo(end);
      mid.normalize().multiplyScalar(2.75 + dist * 0.36);
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const pts = curve.getPoints(48);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const arcMat = new THREE.LineBasicMaterial({
        color: i % 2 === 0 ? 0xf5b041 : 0x2dd4bf,
        transparent: true,
        opacity: 0.65,
      });
      globeGroup.add(new THREE.Line(arcGeo, arcMat));
    });

    // Initial focus toward India
    globeGroup.rotation.y = -2.75;
    globeGroup.rotation.x = 0.22;

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 520;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      beaconMeshes.forEach((b, idx) => {
        const isSel = idx === activeNodeRef.current;
        const pulse = isSel ? 1.65 + Math.sin(t * 5) * 0.35 : 1 + Math.sin(t * 2.5 + idx) * 0.2;
        b.scale.setScalar(pulse);
      });

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [activeSiloIndex]);

  return (
    <div className="relative w-full h-full min-h-[380px]">
      <div ref={containerRef} className="w-full h-full min-h-[380px] cursor-grab active:cursor-grabbing" />
      <div className="pointer-events-none absolute bottom-3 left-3 text-[11px] font-tech uppercase tracking-wider text-cyan-300/80 bg-slate-950/70 px-2.5 py-1 rounded-md border border-cyan-500/20">
        LOKESHAN 3D Grid • Drag Globe
      </div>
    </div>
  );
};
