import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { BHANDARS, type BhandarItem } from '../../data/sevagrahaData';

export type WingFilter = 'all' | 'sevartha' | 'lokartha';

interface ProjectedLabel {
  id: string;
  name: string;
  sanskritSub: string;
  color: string;
  x: number;
  y: number;
  visible: boolean;
  dimmed: boolean;
  isHovered: boolean;
  isSelected: boolean;
}

interface Props {
  wingFilter: WingFilter;
  selectedId: string;
  onSelectBhandar: (item: BhandarItem) => void;
}

export const SevagrahaUniverseCanvas: React.FC<Props> = ({
  wingFilter,
  selectedId,
  onSelectBhandar,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [labels, setLabels] = useState<ProjectedLabel[]>([]);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [webglError, setWebglError] = useState(false);

  const filterRef = useRef<WingFilter>(wingFilter);
  const selectedRef = useRef<string>(selectedId);
  const onSelectRef = useRef(onSelectBhandar);

  filterRef.current = wingFilter;
  selectedRef.current = selectedId;
  onSelectRef.current = onSelectBhandar;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x040711, 0.022);

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 180);
    camera.position.set(0, 8.5, 22);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = false; // preserve smooth page scroll
    controls.enablePan = false;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.42;
    controls.minPolarAngle = Math.PI * 0.22;
    controls.maxPolarAngle = Math.PI * 0.62;

    // Post-processing with UnrealBloomPass
    const composer = new EffectComposer(renderer);
    const renderPass = new RenderPass(scene, camera);
    composer.addPass(renderPass);
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.72,
      0.55,
      0.22
    );
    composer.addPass(bloomPass);
    composer.addPass(new OutputPass());

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.65);
    scene.add(ambientLight);
    const keyLight = new THREE.PointLight(0xf5b041, 45, 50, 1.5);
    keyLight.position.set(0, 4, 2);
    scene.add(keyLight);
    const rimLight1 = new THREE.PointLight(0x2dd4bf, 28, 45, 1.4);
    rimLight1.position.set(-14, 8, -8);
    scene.add(rimLight1);
    const rimLight2 = new THREE.PointLight(0x38bdf8, 28, 45, 1.4);
    rimLight2.position.set(14, -6, 8);
    scene.add(rimLight2);

    // ---------------------------------------------------------
    // 1. CENTRAL "4ALL" SACRED QUANTUM CORE
    // ---------------------------------------------------------
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // Textured 3D holographic emblem disc inside the core
    const textureLoader = new THREE.TextureLoader();
    const emblemTex = textureLoader.load(`${import.meta.env.BASE_URL}assets/sevagraha-emblem.jpg`);
    emblemTex.colorSpace = THREE.SRGBColorSpace;
    const emblemGeo = new THREE.CircleGeometry(2.35, 64);
    const emblemMat = new THREE.MeshBasicMaterial({
      map: emblemTex,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const emblemMesh = new THREE.Mesh(emblemGeo, emblemMat);
    coreGroup.add(emblemMesh);

    // Inner crystalline octahedron
    const crystalGeo = new THREE.OctahedronGeometry(1.45, 1);
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xf5b041,
      emissive: 0x7c2d12,
      emissiveIntensity: 0.45,
      metalness: 0.25,
      roughness: 0.12,
      transmission: 0.5,
      wireframe: true,
    });
    const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
    coreGroup.add(crystalMesh);

    // Custom GLSL aura shell around core
    const auraGeo = new THREE.SphereGeometry(2.65, 48, 48);
    const auraMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      uniforms: {
        uTime: { value: 0 },
        uColorA: { value: new THREE.Color('#F5B041') },
        uColorB: { value: new THREE.Color('#2DD4BF') },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPosition = -mvPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        void main() {
          vec3 viewDir = normalize(vViewPosition);
          float fresnel = pow(1.0 - abs(dot(vNormal, viewDir)), 2.6);
          float pulse = 0.5 + 0.5 * sin(uTime * 1.8);
          vec3 col = mix(uColorA, uColorB, pulse);
          gl_FragColor = vec4(col, fresnel * 0.55);
        }
      `,
    });
    const auraMesh = new THREE.Mesh(auraGeo, auraMat);
    coreGroup.add(auraMesh);

    // Two tilted counter-rotating Sevartha & Lokartha orbital rings
    const ringGeo1 = new THREE.TorusGeometry(3.4, 0.035, 16, 128);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x2dd4bf,
      emissive: 0x2dd4bf,
      emissiveIntensity: 1.3,
    });
    const sevarthaRing = new THREE.Mesh(ringGeo1, ringMat1);
    sevarthaRing.rotation.x = Math.PI * 0.38;
    sevarthaRing.rotation.y = Math.PI * 0.14;
    coreGroup.add(sevarthaRing);

    const ringGeo2 = new THREE.TorusGeometry(3.9, 0.035, 16, 128);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.3,
    });
    const lokarthaRing = new THREE.Mesh(ringGeo2, ringMat2);
    lokarthaRing.rotation.x = -Math.PI * 0.34;
    lokarthaRing.rotation.z = Math.PI * 0.22;
    coreGroup.add(lokarthaRing);

    // Outer reference constellation orbit track
    const outerTrackGeo = new THREE.TorusGeometry(9.2, 0.018, 12, 180);
    const outerTrackMat = new THREE.MeshBasicMaterial({
      color: 0x64748b,
      transparent: true,
      opacity: 0.28,
    });
    const outerTrack = new THREE.Mesh(outerTrackGeo, outerTrackMat);
    outerTrack.rotation.x = Math.PI / 2;
    scene.add(outerTrack);

    // ---------------------------------------------------------
    // 2. TWELVE ORBITING BHANDAR NODES & ENERGY FILAMENTS
    // ---------------------------------------------------------
    interface NodeRecord {
      item: BhandarItem;
      group: THREE.Group;
      mesh: THREE.Mesh;
      ring: THREE.Mesh;
      filament: THREE.Line;
      baseAngle: number;
      radius: number;
      yAmplitude: number;
      hitMesh: THREE.Mesh;
    }

    const nodeRecords: NodeRecord[] = [];
    const hitMeshes: THREE.Object3D[] = [];

    BHANDARS.forEach((item, idx) => {
      const baseAngle = (idx / BHANDARS.length) * Math.PI * 2;
      const radius = idx % 2 === 0 ? 8.8 : 10.1;
      const yAmplitude = idx % 3 === 0 ? 1.45 : idx % 3 === 1 ? -1.15 : 0.65;

      const nodeGroup = new THREE.Group();
      scene.add(nodeGroup);

      const nodeColor = new THREE.Color(item.color);

      // Crystal planet
      const geo = new THREE.DodecahedronGeometry(0.56, 0);
      const mat = new THREE.MeshStandardMaterial({
        color: nodeColor,
        emissive: nodeColor,
        emissiveIntensity: 0.85,
        metalness: 0.35,
        roughness: 0.2,
      });
      const mesh = new THREE.Mesh(geo, mat);
      nodeGroup.add(mesh);

      // Invisible slightly larger raycast target for effortless hover/click
      const hitGeo = new THREE.SphereGeometry(1.15, 12, 12);
      const hitMat = new THREE.MeshBasicMaterial({ visible: false });
      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.userData = { bhandarId: item.id };
      nodeGroup.add(hitMesh);
      hitMeshes.push(hitMesh);

      // Orbital halo around node
      const haloGeo = new THREE.TorusGeometry(0.9, 0.025, 12, 48);
      const haloMat = new THREE.MeshBasicMaterial({
        color: nodeColor,
        transparent: true,
        opacity: 0.65,
      });
      const ring = new THREE.Mesh(haloGeo, haloMat);
      ring.rotation.x = Math.PI * 0.42;
      nodeGroup.add(ring);

      // Dynamic line filament connecting node to Core
      const linePositions = new Float32Array(6);
      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
      const lineMat = new THREE.LineBasicMaterial({
        color: nodeColor,
        transparent: true,
        opacity: 0.35,
      });
      const filament = new THREE.Line(lineGeo, lineMat);
      scene.add(filament);

      nodeRecords.push({
        item,
        group: nodeGroup,
        mesh,
        ring,
        filament,
        baseAngle,
        radius,
        yAmplitude,
        hitMesh,
      });
    });

    // ---------------------------------------------------------
    // 3. STARFIELD & BI-DIRECTIONAL OFFER/REQUIRE PARTICLES
    // ---------------------------------------------------------
    const particleCount = 1800;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color('#F5B041'),
      new THREE.Color('#2DD4BF'),
      new THREE.Color('#38BDF8'),
      new THREE.Color('#A855F7'),
    ];

    for (let i = 0; i < particleCount; i++) {
      const r = 4.5 + Math.random() * 28;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI * 0.7;
      pPositions[i * 3] = r * Math.cos(theta) * Math.cos(phi);
      pPositions[i * 3 + 1] = r * Math.sin(phi) * 0.85;
      pPositions[i * 3 + 2] = r * Math.sin(theta) * Math.cos(phi);

      const col = palette[i % palette.length];
      pColors[i * 3] = col.r;
      pColors[i * 3 + 1] = col.g;
      pColors[i * 3 + 2] = col.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // ---------------------------------------------------------
    // 4. INTERACTION (RAYCASTING + POINTER PARALLAX)
    // ---------------------------------------------------------
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-99, -99);
    let currentHover: string | null = null;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handleClick = () => {
      if (currentHover) {
        const found = BHANDARS.find((b) => b.id === currentHover);
        if (found) onSelectRef.current(found);
      }
    };

    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('click', handleClick);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      composer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // ---------------------------------------------------------
    // 5. ANIMATION LOOP
    // ---------------------------------------------------------
    const clock = new THREE.Clock();
    const tempVec = new THREE.Vector3();
    let frameId = 0;
    let labelTick = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      auraMat.uniforms.uTime.value = elapsed;
      crystalMesh.rotation.y = elapsed * 0.45;
      crystalMesh.rotation.x = Math.sin(elapsed * 0.35) * 0.25;
      emblemMesh.lookAt(camera.position);

      sevarthaRing.rotation.z = elapsed * 0.32;
      lokarthaRing.rotation.z = -elapsed * 0.28;
      particles.rotation.y = elapsed * 0.025;

      // Raycast check
      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObjects(hitMeshes, false);
      const hitId =
        intersects.length > 0
          ? (intersects[0].object.userData.bhandarId as string)
          : null;

      if (hitId !== currentHover) {
        currentHover = hitId;
        setHoveredId(hitId);
        renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab';
      }

      const activeFilter = filterRef.current;
      const activeSelected = selectedRef.current;

      const nextLabels: ProjectedLabel[] = [];
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;

      nodeRecords.forEach((rec, idx) => {
        const angle = rec.baseAngle + elapsed * 0.11;
        const x = Math.cos(angle) * rec.radius;
        const z = Math.sin(angle) * rec.radius;
        const y = Math.sin(angle * 2 + idx) * rec.yAmplitude;

        rec.group.position.set(x, y, z);
        rec.mesh.rotation.y = elapsed * 0.7 + idx;
        rec.mesh.rotation.x = elapsed * 0.4;
        rec.ring.rotation.y = elapsed * 0.9;

        const matchesFilter =
          activeFilter === 'all' ||
          rec.item.wing === 'both' ||
          rec.item.wing === activeFilter;

        const isSel = rec.item.id === activeSelected;
        const isHov = rec.item.id === currentHover;

        const targetScale = isSel ? 1.55 : isHov ? 1.38 : matchesFilter ? 1.0 : 0.65;
        rec.group.scale.lerp(
          new THREE.Vector3(targetScale, targetScale, targetScale),
          0.12
        );

        const mat = rec.mesh.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = isSel || isHov ? 1.8 : matchesFilter ? 0.85 : 0.2;
        mat.opacity = matchesFilter ? 1 : 0.35;
        mat.transparent = !matchesFilter;

        const lMat = rec.filament.material as THREE.LineBasicMaterial;
        lMat.opacity = isSel || isHov ? 0.85 : matchesFilter ? 0.28 : 0.06;

        // Update filament endpoints
        const posAttr = rec.filament.geometry.getAttribute(
          'position'
        ) as THREE.BufferAttribute;
        posAttr.setXYZ(0, 0, 0, 0);
        posAttr.setXYZ(1, x, y, z);
        posAttr.needsUpdate = true;

        // Project 3D position to 2D screen space for floating HTML badges
        tempVec.set(x, y + 0.95, z);
        tempVec.project(camera);
        const visible = tempVec.z < 1 && tempVec.z > -1;
        const screenX = (tempVec.x * 0.5 + 0.5) * w;
        const screenY = (-tempVec.y * 0.5 + 0.5) * h;

        nextLabels.push({
          id: rec.item.id,
          name: rec.item.name.replace(' Bhandar', ''),
          sanskritSub: rec.item.sanskritSub,
          color: rec.item.color,
          x: screenX,
          y: screenY,
          visible,
          dimmed: !matchesFilter,
          isHovered: isHov,
          isSelected: isSel,
        });
      });

      // Throttle React state updates to ~30fps for smooth performance
      labelTick++;
      if (labelTick % 2 === 0) {
        setLabels(nextLabels);
      }

      controls.update();
      composer.render();
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('click', handleClick);
      controls.dispose();
      composer.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglError) {
    return (
      <div className="relative w-full h-full flex items-center justify-center bg-[#040711]">
        <img
          src={`${import.meta.env.BASE_URL}assets/sevagraha-emblem.jpg`}
          alt="Sevagraha Sacred Emblem"
          className="w-80 h-80 object-contain opacity-80 animate-pulse-glow"
        />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden">
      <div ref={containerRef} className="w-full h-full" />

      {/* 3D-Projected Interactive Floating Labels for All 12 Bhandars */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {labels.map((lbl) => {
          if (!lbl.visible) return null;
          return (
            <button
              key={lbl.id}
              type="button"
              onClick={() => {
                const found = BHANDARS.find((b) => b.id === lbl.id);
                if (found) onSelectBhandar(found);
              }}
              style={{
                transform: `translate(-50%, -50%) translate3d(${lbl.x}px, ${lbl.y}px, 0)`,
                borderColor: lbl.isSelected || lbl.isHovered ? lbl.color : 'rgba(148,163,184,0.22)',
                boxShadow:
                  lbl.isSelected || lbl.isHovered
                    ? `0 0 22px ${lbl.color}66`
                    : '0 4px 14px rgba(0,0,0,0.6)',
              }}
              className={`pointer-events-auto absolute top-0 left-0 px-2.5 py-1 rounded-full border backdrop-blur-md transition-opacity duration-200 flex items-center gap-1.5 text-xs font-medium ${
                lbl.isSelected
                  ? 'bg-slate-900/95 text-white scale-110 z-20'
                  : lbl.isHovered
                  ? 'bg-slate-900/90 text-white z-20'
                  : 'bg-slate-950/65 text-slate-200 hover:text-white z-10'
              } ${lbl.dimmed ? 'opacity-25' : 'opacity-95'}`}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: lbl.color }}
              />
              <span className="font-display tracking-wide">{lbl.name}</span>
              <span className="text-[10px] text-slate-400 hidden sm:inline">
                {lbl.sanskritSub}
              </span>
            </button>
          );
        })}
      </div>

      {/* Subtle Drag Hint */}
      <div className="pointer-events-none absolute bottom-4 right-5 hidden md:flex items-center gap-2 text-[11px] font-tech uppercase tracking-widest text-slate-400/80 bg-slate-950/60 px-3 py-1.5 rounded-full border border-slate-800/80">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
        Drag 3D Orbit • Click any Bhandar node {hoveredId ? `• ${hoveredId.toUpperCase()}` : ''}
      </div>
    </div>
  );
};
