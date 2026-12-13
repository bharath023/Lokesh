import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { DIGIPIN_PINS, type DigipinPin, type LokationLayer } from '../../data/siteContent';

export type GeoAiViewMode = 'grid' | 'heatmap' | 'routing';

interface Props {
  activeLayers: Record<LokationLayer, boolean>;
  zoomIndia: boolean;
  selectedPin: DigipinPin;
  matchedPinIds?: string[];
  geoAiMode?: GeoAiViewMode;
  onSelectPin: (pin: DigipinPin) => void;
}

const LAYER_COLORS: Record<LokationLayer, string> = {
  causes: '#2E8B57',
  needs: '#F2A900',
  volunteers: '#38BDF8',
  sellers: '#C85A32',
};

function latLonToVec3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

export const LokationGlobe3D: React.FC<Props> = ({
  activeLayers,
  zoomIndia,
  selectedPin,
  matchedPinIds = [],
  geoAiMode = 'routing',
  onSelectPin,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFallback, setWebglFallback] = useState(false);

  const layersRef = useRef(activeLayers);
  const zoomRef = useRef(zoomIndia);
  const selectedRef = useRef(selectedPin);
  const matchedRef = useRef(matchedPinIds);
  const geoAiModeRef = useRef(geoAiMode);
  const onSelectRef = useRef(onSelectPin);

  layersRef.current = activeLayers;
  zoomRef.current = zoomIndia;
  selectedRef.current = selectedPin;
  matchedRef.current = matchedPinIds;
  geoAiModeRef.current = geoAiMode;
  onSelectRef.current = onSelectPin;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglFallback(true);
      return;
    }

    const w = container.clientWidth || 540;
    const h = container.clientHeight || 440;
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
    camera.position.set(0, 1.8, 8.6);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.enablePan = false;

    const ambient = new THREE.AmbientLight(0xfef3c7, 0.8);
    scene.add(ambient);
    const sun = new THREE.DirectionalLight(0xfff7ed, 1.5);
    sun.position.set(5, 6, 6);
    scene.add(sun);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // Warm Deep Indigo Earth Core
    const earthGeo = new THREE.SphereGeometry(2.6, 56, 56);
    const earthMat = new THREE.MeshPhongMaterial({
      color: 0x16224a,
      emissive: 0x0b122b,
      shininess: 28,
    });
    globeGroup.add(new THREE.Mesh(earthGeo, earthMat));

    // DIGIPIN Geodesic Survey Mesh
    const gridGeo = new THREE.IcosahedronGeometry(2.63, 4);
    const gridMat = new THREE.MeshBasicMaterial({
      color: 0xf2a900,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    });
    globeGroup.add(new THREE.Mesh(gridGeo, gridMat));

    // India focus halo
    const indiaCenter = latLonToVec3(21.5, 78.9, 2.66);
    const indiaHaloGeo = new THREE.RingGeometry(0.55, 0.62, 48);
    const indiaHaloMat = new THREE.MeshBasicMaterial({
      color: 0xf2a900,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.55,
    });
    const indiaHalo = new THREE.Mesh(indiaHaloGeo, indiaHaloMat);
    indiaHalo.position.copy(indiaCenter);
    indiaHalo.lookAt(indiaCenter.clone().multiplyScalar(2));
    globeGroup.add(indiaHalo);

    // Pin markers + GeoAI Heatmap Rings
    interface PinMeshRec {
      pin: DigipinPin;
      group: THREE.Group;
      sphere: THREE.Mesh;
      ring: THREE.Mesh;
      heatRing: THREE.Mesh;
      hitMesh: THREE.Mesh;
      pos: THREE.Vector3;
    }

    const pinRecords: PinMeshRec[] = [];
    const hitMeshes: THREE.Object3D[] = [];

    DIGIPIN_PINS.forEach((pin) => {
      const pos = latLonToVec3(pin.lat, pin.lon, 2.67);
      const g = new THREE.Group();
      g.position.copy(pos);
      g.lookAt(pos.clone().multiplyScalar(2));
      globeGroup.add(g);

      const col = new THREE.Color(LAYER_COLORS[pin.layer]);
      const sGeo = new THREE.SphereGeometry(0.075, 16, 16);
      const sMat = new THREE.MeshBasicMaterial({ color: col });
      const sphere = new THREE.Mesh(sGeo, sMat);
      g.add(sphere);

      const rGeo = new THREE.RingGeometry(0.11, 0.145, 24);
      const rMat = new THREE.MeshBasicMaterial({
        color: col,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.8,
      });
      const ring = new THREE.Mesh(rGeo, rMat);
      g.add(ring);

      // GeoAI Hotspot / Demand Density Isochrone Ring
      const heatGeo = new THREE.RingGeometry(0.19, 0.34, 32);
      const heatMat = new THREE.MeshBasicMaterial({
        color: pin.layer === 'needs' || pin.layer === 'causes' ? 0xf2a900 : 0x38bdf8,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.32,
      });
      const heatRing = new THREE.Mesh(heatGeo, heatMat);
      g.add(heatRing);

      const hGeo = new THREE.SphereGeometry(0.24, 10, 10);
      const hMat = new THREE.MeshBasicMaterial({ visible: false });
      const hitMesh = new THREE.Mesh(hGeo, hMat);
      hitMesh.userData = { pinId: pin.id };
      g.add(hitMesh);
      hitMeshes.push(hitMesh);

      pinRecords.push({ pin, group: g, sphere, ring, heatRing, hitMesh, pos });
    });

    // Dynamic GeoAI Routing Arcs Group (rebuilt only when selection/matches change)
    const geoAiArcsGroup = new THREE.Group();
    globeGroup.add(geoAiArcsGroup);

    // Traveling GeoAI Dispatch Packets along arcs
    const packetMeshes: Array<{ curve: THREE.QuadraticBezierCurve3; mesh: THREE.Mesh; speed: number }> = [];

    const rebuildGeoAiArcs = () => {
      while (geoAiArcsGroup.children.length > 0) {
        const child = geoAiArcsGroup.children[0];
        geoAiArcsGroup.remove(child);
      }
      packetMeshes.length = 0;

      const sel = selectedRef.current;
      const start = latLonToVec3(sel.lat, sel.lon, 2.67);
      const targets =
        matchedRef.current.length > 0
          ? DIGIPIN_PINS.filter((p) => p.id !== sel.id && matchedRef.current.includes(p.id))
          : DIGIPIN_PINS.filter((p) => p.id !== sel.id);

      targets.forEach((tgt, idx) => {
        const end = latLonToVec3(tgt.lat, tgt.lon, 2.67);
        const mid = start.clone().add(end).multiplyScalar(0.5);
        const dist = start.distanceTo(end);
        mid.normalize().multiplyScalar(2.67 + Math.max(0.18, dist * 0.28));
        const curve = new THREE.QuadraticBezierCurve3(start, mid, end);

        const isMatched = matchedRef.current.includes(tgt.id);
        const arcGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(40));
        const arcMat = new THREE.LineBasicMaterial({
          color: isMatched ? 0x38bdf8 : 0xf2a900,
          transparent: true,
          opacity: isMatched ? 0.85 : 0.35,
        });
        geoAiArcsGroup.add(new THREE.Line(arcGeo, arcMat));

        // Animated light pulse packet along GeoAI corridor
        const pGeo = new THREE.SphereGeometry(0.038, 10, 10);
        const pMat = new THREE.MeshBasicMaterial({
          color: isMatched ? 0x7dd3fc : 0xffd770,
        });
        const pMesh = new THREE.Mesh(pGeo, pMat);
        geoAiArcsGroup.add(pMesh);
        packetMeshes.push({ curve, mesh: pMesh, speed: 0.35 + idx * 0.08 });
      });
    };

    rebuildGeoAiArcs();
    let lastSig = `${selectedRef.current.id}:${matchedRef.current.join(',')}`;

    // Orient globe cleanly toward India by default
    globeGroup.rotation.y = -2.85;
    globeGroup.rotation.x = 0.28;

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-99, -99);
    let hoverPin: string | null = null;

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onClick = () => {
      if (hoverPin) {
        const found = DIGIPIN_PINS.find((p) => p.id === hoverPin);
        if (found) onSelectRef.current(found);
      }
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('click', onClick);

    const handleResize = () => {
      if (!container) return;
      const cw = container.clientWidth || 540;
      const ch = container.clientHeight || 440;
      camera.aspect = cw / ch;
      camera.updateProjectionMatrix();
      renderer.setSize(cw, ch);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const nextSig = `${selectedRef.current.id}:${matchedRef.current.join(',')}`;
      if (nextSig !== lastSig) {
        lastSig = nextSig;
        rebuildGeoAiArcs();
      }

      const mode = geoAiModeRef.current;
      geoAiArcsGroup.visible = mode === 'routing' || mode === 'grid';

      // Smooth zoom to India DIGIPIN view vs Global view
      const targetZ = zoomRef.current ? 5.25 : 8.4;
      const targetY = zoomRef.current ? 0.85 : 1.7;
      camera.position.z += (targetZ - camera.position.z) * 0.06;
      camera.position.y += (targetY - camera.position.y) * 0.06;

      if (!zoomRef.current) {
        globeGroup.rotation.y += 0.0014;
      } else {
        globeGroup.rotation.y += (-2.94 - globeGroup.rotation.y) * 0.05;
        globeGroup.rotation.x += (0.34 - globeGroup.rotation.x) * 0.05;
      }

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      hoverPin = hits.length > 0 ? (hits[0].object.userData.pinId as string) : null;
      renderer.domElement.style.cursor = hoverPin ? 'pointer' : 'grab';

      const active = layersRef.current;
      const selId = selectedRef.current.id;
      const matched = matchedRef.current;

      pinRecords.forEach((rec, i) => {
        const visible = active[rec.pin.layer];
        rec.group.visible = visible;
        const isSel = rec.pin.id === selId;
        const isMatch = matched.includes(rec.pin.id);

        const pulse = isSel
          ? 1.6 + Math.sin(t * 4.5) * 0.25
          : isMatch
          ? 1.32 + Math.sin(t * 3.2 + i) * 0.18
          : 1 + Math.sin(t * 2.5 + i) * 0.14;
        rec.group.scale.setScalar(pulse);

        rec.heatRing.visible = mode === 'heatmap' || isSel || isMatch;
        const heatMat = rec.heatRing.material as THREE.MeshBasicMaterial;
        heatMat.opacity =
          mode === 'heatmap'
            ? 0.28 + Math.sin(t * 3 + i) * 0.18
            : isSel || isMatch
            ? 0.42
            : 0.12;
      });

      // Move GeoAI dispatch packets smoothly along curves
      packetMeshes.forEach((pkt, idx) => {
        const u = (t * pkt.speed + idx * 0.21) % 1;
        pkt.curve.getPointAt(u, pkt.mesh.position);
      });

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('click', onClick);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFallback) {
    return (
      <div className="w-full h-[400px] rounded-2xl bg-[#1E2A5A] flex items-center justify-center p-6 text-center text-amber-100">
        <div>
          <div className="font-display text-lg font-bold mb-1">
            LOKATION GeoAI DIGIPIN Grid (Static Fallback)
          </div>
          <p className="text-xs text-slate-300">
            Active DIGIPIN: {selectedPin.digipin} — {selectedPin.neighbourhood}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[400px] sm:h-[440px]">
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
};
