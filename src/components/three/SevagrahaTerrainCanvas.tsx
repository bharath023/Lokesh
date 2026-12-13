import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { BHANDARS, type BhandarItem } from '../../data/sevagrahaData';
import type { WingFilter } from './SevagrahaUniverseCanvas';

export type CameraMode = 'orbit' | 'follow' | 'overview';

interface CampLabel {
  id: string;
  campNumber: number;
  name: string;
  sanskritSub: string;
  color: string;
  elevation: number;
  digipin: string;
  x: number;
  y: number;
  visible: boolean;
  dimmed: boolean;
  isSelected: boolean;
  isHovered: boolean;
}

interface Props {
  wingFilter: WingFilter;
  selectedId: string;
  dawnProgress: number; // 0 (golden dawn) -> 1 (twilight / starlight)
  cameraMode: CameraMode;
  onSelectBhandar: (item: BhandarItem) => void;
}

// Deterministic terrain height function matching GLSL terrain sculpture
function terrainHeight(x: number, z: number): number {
  const distFromCenter = Math.sqrt(x * x + z * z);
  // Central ridge spine + flanking valley terraces + Himalayan-style high peak
  const ridge1 = Math.sin(x * 0.14 + 0.4) * Math.cos(z * 0.12 - 0.3) * 3.8;
  const ridge2 = Math.sin((x + z) * 0.24) * 1.9 + Math.cos((x - z) * 0.31) * 1.35;
  const detail = Math.sin(x * 0.65) * Math.cos(z * 0.65) * 0.55;
  const centralPeak = Math.exp(-(distFromCenter * distFromCenter) / 145) * 6.2;
  const eastPeak =
    Math.exp(-(((x - 11) * (x - 11) + (z + 8) * (z + 8)) / 58)) * 5.8;
  const westPeak =
    Math.exp(-(((x + 12) * (x + 12) + (z - 7) * (z - 7)) / 64)) * 5.2;

  const h = ridge1 + ridge2 + detail + centralPeak + eastPeak + westPeak - 1.2;
  // Flatten edges smoothly into distant atmospheric mist
  const falloff = Math.max(0.15, 1 - Math.pow(distFromCenter / 38, 2.2));
  return Math.max(-2.2, h * falloff);
}

// 12 Base Camp coordinates distributed across peaks, passes, and valleys
const CAMP_COORDS: Array<{ x: number; z: number; digipin: string }> = [
  { x: -13.5, z: 8.5, digipin: '48K-1Y2-9A4' }, // Yojan
  { x: -6.5, z: 12.0, digipin: '48K-2U4-7B1' }, // Udyam
  { x: 2.0, z: 13.5, digipin: '48K-3D8-6C3' }, // Udyog
  { x: 10.5, z: 10.2, digipin: '48K-4P1-5D9' }, // Pashu
  { x: 14.5, z: 2.5, digipin: '48K-5J6-2E7' }, // Jan
  { x: 11.2, z: -7.8, digipin: '48K-6K9-8F2' }, // Krishi
  { x: 3.5, z: -13.0, digipin: '48K-7A3-4G5' }, // Arogya
  { x: -5.5, z: -12.4, digipin: '48K-8V7-1H8' }, // Vidya
  { x: -12.8, z: -6.8, digipin: '48K-9N5-3J6' }, // Nyaya
  { x: -15.2, z: 0.5, digipin: '48K-0T2-6K1' }, // Vitta
  { x: -4.0, z: -2.5, digipin: '48K-1S8-9L4' }, // Sanskriti
  { x: 1.8, z: 1.5, digipin: '48K-4A1-0S9' }, // Seva (Summit Core)
];

export const SevagrahaTerrainCanvas: React.FC<Props> = ({
  wingFilter,
  selectedId,
  dawnProgress,
  cameraMode,
  onSelectBhandar,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [labels, setLabels] = useState<CampLabel[]>([]);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [webglError, setWebglError] = useState(false);

  const filterRef = useRef(wingFilter);
  const selectedRef = useRef(selectedId);
  const dawnRef = useRef(dawnProgress);
  const camModeRef = useRef(cameraMode);
  const onSelectRef = useRef(onSelectBhandar);

  filterRef.current = wingFilter;
  selectedRef.current = selectedId;
  dawnRef.current = dawnProgress;
  camModeRef.current = cameraMode;
  onSelectRef.current = onSelectBhandar;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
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
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const skyColor = new THREE.Color(0x040814);
    scene.background = skyColor;
    scene.fog = new THREE.FogExp2(0x060b1c, 0.017);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 220);
    camera.position.set(0, 14.5, 29);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.055;
    controls.enableZoom = false; // keep page scrolling smooth
    controls.enablePan = false;
    controls.maxPolarAngle = Math.PI * 0.46;
    controls.minPolarAngle = Math.PI * 0.14;
    controls.target.set(0, 1.5, 0);

    // Post-Processing Bloom (creates that Gokyo luminous dawn glow on peaks & beacons)
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.58,
      0.6,
      0.28
    );
    composer.addPass(bloomPass);
    composer.addPass(new OutputPass());

    // Lights
    const ambientLight = new THREE.AmbientLight(0xbcd2f5, 0.45);
    scene.add(ambientLight);
    const sunLight = new THREE.DirectionalLight(0xffb347, 2.2);
    sunLight.position.set(25, 14, -18);
    scene.add(sunLight);

    // ------------------------------------------------------------------
    // 1. REAL-TIME PROCEDURAL 3D TERRAIN WITH CUSTOM GLSL SHADERS
    //    (Gokyo-inspired dawn flowing down peaks + LOKESHAN contour lines)
    // ------------------------------------------------------------------
    const terrainSize = 68;
    const segments = 176;
    const terrainGeo = new THREE.PlaneGeometry(terrainSize, terrainSize, segments, segments);
    terrainGeo.rotateX(-Math.PI / 2);

    const posAttr = terrainGeo.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vz = posAttr.getZ(i);
      posAttr.setY(i, terrainHeight(vx, vz));
    }
    terrainGeo.computeVertexNormals();

    const terrainUniforms = {
      uTime: { value: 0 },
      uDawn: { value: dawnRef.current },
      uSunDir: { value: new THREE.Vector3(0.75, 0.35, -0.55).normalize() },
      uFogColor: { value: new THREE.Color(0x060b1c) },
      uFogDensity: { value: 0.022 },
    };

    const terrainMat = new THREE.ShaderMaterial({
      uniforms: terrainUniforms,
      vertexShader: `
        varying vec3 vWorldPos;
        varying vec3 vNormal;
        varying float vElevation;

        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldPos = worldPos.xyz;
          vNormal = normalize(mat3(modelMatrix) * normal);
          vElevation = position.y;
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uDawn;
        uniform vec3 uSunDir;
        uniform vec3 uFogColor;
        uniform float uFogDensity;

        varying vec3 vWorldPos;
        varying vec3 vNormal;
        varying float vElevation;

        void main() {
          vec3 N = normalize(vNormal);
          vec3 L = normalize(uSunDir);
          vec3 V = normalize(cameraPosition - vWorldPos);

          // Base elevation biomes: deep valley sapphire -> fertile teal -> granite slate -> saffron snow peaks
          vec3 valleyCol = vec3(0.025, 0.065, 0.13);
          vec3 midCol = vec3(0.055, 0.125, 0.21);
          vec3 ridgeCol = vec3(0.14, 0.20, 0.31);
          vec3 peakCol = vec3(0.76, 0.84, 0.96);

          float hNorm = clamp((vElevation + 2.0) / 11.5, 0.0, 1.0);
          vec3 baseCol = mix(valleyCol, midCol, smoothstep(0.0, 0.35, hNorm));
          baseCol = mix(baseCol, ridgeCol, smoothstep(0.32, 0.72, hNorm));
          baseCol = mix(baseCol, peakCol, smoothstep(0.68, 0.96, hNorm));

          // Dawn sunlight flowing down from high peaks (uDawn: 0 = warm saffron sunrise, 1 = starry twilight)
          float diff = max(dot(N, L), 0.0);
          float dawnSweep = smoothstep(0.15 + uDawn * 0.55, 0.92, hNorm + diff * 0.25);
          vec3 saffronSun = mix(vec3(1.0, 0.58, 0.16), vec3(0.35, 0.55, 0.95), uDawn);
          vec3 rimGlow = saffronSun * pow(1.0 - max(dot(N, V), 0.0), 2.5) * (0.45 + 0.55 * (1.0 - uDawn));

          vec3 litCol = baseCol * (0.38 + 0.85 * diff) + saffronSun * dawnSweep * (0.72 - uDawn * 0.42) + rimGlow * 0.35;

          // LOKESHAN / DIGIPIN luminous topographic contour isolines
          float contourInterval = 0.72;
          float contourVal = abs(fract(vElevation / contourInterval - 0.5) - 0.5) / fwidth(vElevation / contourInterval);
          float contourLine = 1.0 - min(contourVal, 1.0);
          // Subtle animated pulse traveling along contour bands
          float pulseWave = 0.55 + 0.45 * sin(vElevation * 1.4 - uTime * 1.6);
          vec3 contourColor = mix(vec3(0.18, 0.83, 0.75), vec3(0.96, 0.69, 0.25), hNorm);
          litCol += contourColor * contourLine * 0.38 * pulseWave;

          // Fine DIGIPIN spatial grid etched across valleys
          float gx = abs(fract(vWorldPos.x * 0.25 - 0.5) - 0.5) / fwidth(vWorldPos.x * 0.25);
          float gz = abs(fract(vWorldPos.z * 0.25 - 0.5) - 0.5) / fwidth(vWorldPos.z * 0.25);
          float gridLine = 1.0 - min(min(gx, gz), 1.0);
          litCol += vec3(0.22, 0.74, 0.97) * gridLine * 0.11 * (1.0 - hNorm * 0.6);

          // Exponential distance fog into cosmic horizon
          float dist = length(cameraPosition - vWorldPos);
          float fogFactor = 1.0 - exp(-pow(dist * uFogDensity, 2.0));
          vec3 finalCol = mix(litCol, uFogColor, clamp(fogFactor, 0.0, 1.0));

          gl_FragColor = vec4(finalCol, 1.0);
        }
      `,
    });

    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    scene.add(terrainMesh);

    // ------------------------------------------------------------------
    // 2. STARFIELD & RISING GOLDEN/TEAL ATMOSPHERIC DUST
    // ------------------------------------------------------------------
    const starCount = 1600;
    const starPos = new Float32Array(starCount * 3);
    const starCol = new Float32Array(starCount * 3);
    const c1 = new THREE.Color('#F5B041');
    const c2 = new THREE.Color('#2DD4BF');
    const c3 = new THREE.Color('#E2E8F0');

    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 95;
      starPos[i * 3 + 1] = 2 + Math.random() * 34;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 95;
      const picked = i % 5 === 0 ? c1 : i % 3 === 0 ? c2 : c3;
      starCol[i * 3] = picked.r;
      starCol[i * 3 + 1] = picked.g;
      starCol[i * 3 + 2] = picked.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.13,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // ------------------------------------------------------------------
    // 3. TWELVE BHANDAR BASE CAMPS ON THE TERRAIN + FLIGHT SPLINE
    // ------------------------------------------------------------------
    interface CampRecord {
      item: BhandarItem;
      campNumber: number;
      digipin: string;
      elevationMeters: number;
      worldPos: THREE.Vector3;
      group: THREE.Group;
      beacon: THREE.Mesh;
      ring: THREE.Mesh;
      pillar: THREE.Mesh;
      hitMesh: THREE.Mesh;
    }

    const campRecords: CampRecord[] = [];
    const hitMeshes: THREE.Object3D[] = [];
    const splinePoints: THREE.Vector3[] = [];

    BHANDARS.forEach((item, idx) => {
      const coord = CAMP_COORDS[idx];
      const groundY = terrainHeight(coord.x, coord.z);
      const campPos = new THREE.Vector3(coord.x, groundY + 0.55, coord.z);
      const flightPoint = new THREE.Vector3(coord.x, groundY + 2.6, coord.z);
      splinePoints.push(flightPoint);

      const group = new THREE.Group();
      group.position.copy(campPos);
      scene.add(group);

      const col = new THREE.Color(item.color);

      // Glowing crystalline camp core
      const bGeo = new THREE.OctahedronGeometry(0.45, 0);
      const bMat = new THREE.MeshStandardMaterial({
        color: col,
        emissive: col,
        emissiveIntensity: 1.4,
        metalness: 0.3,
        roughness: 0.2,
      });
      const beacon = new THREE.Mesh(bGeo, bMat);
      group.add(beacon);

      // Vertical DIGIPIN light beam rising into the atmosphere
      const pGeo = new THREE.CylinderGeometry(0.035, 0.14, 3.8, 12, 1, true);
      const pMat = new THREE.MeshBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0.38,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const pillar = new THREE.Mesh(pGeo, pMat);
      pillar.position.y = 1.9;
      group.add(pillar);

      // Ground halo ring
      const rGeo = new THREE.TorusGeometry(0.95, 0.03, 12, 48);
      const rMat = new THREE.MeshBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0.8,
      });
      const ring = new THREE.Mesh(rGeo, rMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = -0.35;
      group.add(ring);

      // Invisible raycast sphere
      const hGeo = new THREE.SphereGeometry(1.45, 10, 10);
      const hMat = new THREE.MeshBasicMaterial({ visible: false });
      const hitMesh = new THREE.Mesh(hGeo, hMat);
      hitMesh.userData = { bhandarId: item.id };
      group.add(hitMesh);
      hitMeshes.push(hitMesh);

      campRecords.push({
        item,
        campNumber: idx + 1,
        digipin: coord.digipin,
        elevationMeters: Math.round(1200 + (groundY + 2) * 580),
        worldPos: campPos,
        group,
        beacon,
        ring,
        pillar,
        hitMesh,
      });
    });

    // Closed smooth flight path connecting all 12 Bhandar Base Camps
    const flightCurve = new THREE.CatmullRomCurve3(splinePoints, true, 'catmullrom', 0.5);
    const arcPts = flightCurve.getPoints(260);
    const arcGeo = new THREE.BufferGeometry().setFromPoints(arcPts);
    const arcMat = new THREE.LineBasicMaterial({
      color: 0xf5b041,
      transparent: true,
      opacity: 0.42,
    });
    scene.add(new THREE.Line(arcGeo, arcMat));

    // ------------------------------------------------------------------
    // 4. 3D "VAYU-4ALL" AUTONOMOUS CRAFT FLYING BETWEEN THE 12 CAMPS
    //    (Gokyo helicopter homage, redesigned as a futuristic Indian aerial craft)
    // ------------------------------------------------------------------
    const craftGroup = new THREE.Group();
    scene.add(craftGroup);

    const fuselageGeo = new THREE.ConeGeometry(0.28, 1.05, 6);
    fuselageGeo.rotateX(Math.PI / 2);
    const fuselageMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.6,
      metalness: 0.7,
      roughness: 0.2,
    });
    const fuselage = new THREE.Mesh(fuselageGeo, fuselageMat);
    craftGroup.add(fuselage);

    const rotorGeo = new THREE.TorusGeometry(0.55, 0.025, 8, 32);
    const rotorMat = new THREE.MeshBasicMaterial({
      color: 0xf5b041,
      transparent: true,
      opacity: 0.9,
    });
    const rotorRing = new THREE.Mesh(rotorGeo, rotorMat);
    rotorRing.rotation.x = Math.PI / 2;
    rotorRing.position.y = 0.22;
    craftGroup.add(rotorRing);

    const rotorBladeGeo = new THREE.BoxGeometry(1.2, 0.02, 0.07);
    const rotorBlade = new THREE.Mesh(
      rotorBladeGeo,
      new THREE.MeshBasicMaterial({ color: 0x2dd4bf })
    );
    rotorBlade.position.y = 0.24;
    craftGroup.add(rotorBlade);

    // ------------------------------------------------------------------
    // 5. RAYCASTING & CAMERA TRANSITION STATE
    // ------------------------------------------------------------------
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

    // ------------------------------------------------------------------
    // 6. ANIMATION LOOP
    // ------------------------------------------------------------------
    const clock = new THREE.Clock();
    const tempVec = new THREE.Vector3();
    const craftPos = new THREE.Vector3();
    const craftLook = new THREE.Vector3();
    const desiredTarget = new THREE.Vector3(0, 1.5, 0);
    const desiredCamPos = new THREE.Vector3(0, 14.5, 29);
    let lastSelectedForFly = selectedRef.current;
    let flyToTimer = 0;
    let frameId = 0;
    let labelTick = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      // Smoothly update dawn cycle & sky fog tint
      const dawnVal = dawnRef.current;
      terrainUniforms.uTime.value = elapsed;
      terrainUniforms.uDawn.value = dawnVal;

      // Shift sun arc from golden east dawn to twilight indigo
      const sunAngle = -0.3 + dawnVal * 1.4;
      terrainUniforms.uSunDir.value
        .set(Math.cos(sunAngle), 0.36 - dawnVal * 0.16, Math.sin(sunAngle) - 0.3)
        .normalize();

      const dawnSky = new THREE.Color(0x0c1328).lerp(new THREE.Color(0x030610), dawnVal);
      scene.background = dawnSky;
      (scene.fog as THREE.FogExp2).color.copy(dawnSky);
      terrainUniforms.uFogColor.value.copy(dawnSky);

      stars.rotation.y = elapsed * 0.008;

      // Move 3D Vayu-4ALL craft along the 12-camp flight spline
      const flightT = (elapsed * 0.022) % 1;
      const nextT = (flightT + 0.01) % 1;
      flightCurve.getPointAt(flightT, craftPos);
      flightCurve.getPointAt(nextT, craftLook);
      craftGroup.position.copy(craftPos);
      craftGroup.lookAt(craftLook);
      rotorBlade.rotation.y = elapsed * 18;
      rotorRing.rotation.z = elapsed * 4;

      // Detect selection change -> trigger smooth fly-to glide
      if (selectedRef.current !== lastSelectedForFly) {
        lastSelectedForFly = selectedRef.current;
        flyToTimer = 2.2;
      }

      const mode = camModeRef.current;
      if (mode === 'follow') {
        desiredTarget.copy(craftPos);
        desiredCamPos.set(craftPos.x + 6.5, craftPos.y + 4.5, craftPos.z + 8.5);
        controls.target.lerp(desiredTarget, 0.04);
        camera.position.lerp(desiredCamPos, 0.035);
      } else if (mode === 'overview') {
        desiredTarget.set(0, 1.5, 0);
        desiredCamPos.set(Math.sin(elapsed * 0.08) * 26, 19.5, Math.cos(elapsed * 0.08) * 26);
        controls.target.lerp(desiredTarget, 0.04);
        camera.position.lerp(desiredCamPos, 0.035);
      } else if (flyToTimer > 0) {
        flyToTimer -= dt;
        const chosen = campRecords.find((c) => c.item.id === selectedRef.current);
        if (chosen) {
          desiredTarget.copy(chosen.worldPos).add(new THREE.Vector3(0, 1.2, 0));
          desiredCamPos
            .copy(chosen.worldPos)
            .add(new THREE.Vector3(chosen.worldPos.x > 0 ? 7.5 : -7.5, 6.2, 10.5));
          controls.target.lerp(desiredTarget, 0.055);
          camera.position.lerp(desiredCamPos, 0.045);
        }
      } else {
        // Gentle idle orbit drift when user isn't dragging
        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.22;
      }

      // Raycast hover check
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
      const nextLabels: CampLabel[] = [];
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;

      campRecords.forEach((rec, i) => {
        rec.beacon.rotation.y = elapsed * 1.1 + i;
        rec.ring.rotation.z = elapsed * 0.8 + i;

        const matches =
          activeFilter === 'all' ||
          rec.item.wing === 'both' ||
          rec.item.wing === activeFilter;

        const isSel = rec.item.id === activeSelected;
        const isHov = rec.item.id === currentHover;

        const scaleTarget = isSel ? 1.48 : isHov ? 1.32 : matches ? 1.0 : 0.65;
        rec.group.scale.lerp(new THREE.Vector3(scaleTarget, scaleTarget, scaleTarget), 0.12);

        const pMat = rec.pillar.material as THREE.MeshBasicMaterial;
        pMat.opacity = isSel || isHov ? 0.72 : matches ? 0.34 : 0.08;

        tempVec.copy(rec.worldPos).add(new THREE.Vector3(0, 2.2, 0));
        tempVec.project(camera);
        const visible = tempVec.z < 1 && tempVec.z > -1;
        const screenX = (tempVec.x * 0.5 + 0.5) * w;
        const screenY = (-tempVec.y * 0.5 + 0.5) * h;

        nextLabels.push({
          id: rec.item.id,
          campNumber: rec.campNumber,
          name: rec.item.name.replace(' Bhandar', ''),
          sanskritSub: rec.item.sanskritSub,
          color: rec.item.color,
          elevation: rec.elevationMeters,
          digipin: rec.digipin,
          x: screenX,
          y: screenY,
          visible,
          dimmed: !matches,
          isSelected: isSel,
          isHovered: isHov,
        });
      });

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
      <div className="w-full h-full relative bg-[#040711]">
        <img
          src={`${import.meta.env.BASE_URL}assets/lokeshan-backdrop.jpg`}
          alt="Sevagraha 3D Terrain"
          className="w-full h-full object-cover opacity-70"
        />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden">
      <div ref={containerRef} className="w-full h-full" />

      {/* 3D-Projected Base Camp Markers (Gokyo 12-Camp Style) */}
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
                borderColor:
                  lbl.isSelected || lbl.isHovered ? lbl.color : 'rgba(148,163,184,0.25)',
                boxShadow:
                  lbl.isSelected || lbl.isHovered
                    ? `0 0 24px ${lbl.color}70`
                    : '0 4px 14px rgba(0,0,0,0.65)',
              }}
              className={`pointer-events-auto absolute top-0 left-0 px-2.5 py-1 rounded-full border backdrop-blur-md transition-opacity duration-200 flex items-center gap-1.5 text-[11px] font-medium cursor-pointer ${
                lbl.isSelected
                  ? 'bg-slate-900/95 text-white scale-110 z-20'
                  : lbl.isHovered
                  ? 'bg-slate-900/90 text-white z-20'
                  : 'bg-slate-950/70 text-slate-200 hover:text-white z-10'
              } ${lbl.dimmed ? 'opacity-25' : 'opacity-95'}`}
            >
              <span className="font-tech text-[9px] text-slate-400">
                {String(lbl.campNumber).padStart(2, '0')}
              </span>
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: lbl.color }}
              />
              <span className="font-display tracking-wide">{lbl.name}</span>
              {(lbl.isSelected || lbl.isHovered) && (
                <span className="hidden sm:inline font-tech text-[9px] text-cyan-300 ml-0.5">
                  {lbl.elevation}m
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Subtle Bottom-Right Drag Hint */}
      <div className="pointer-events-none absolute bottom-4 right-5 hidden xl:flex items-center gap-2 text-[10px] font-tech uppercase tracking-widest text-slate-300/80 bg-slate-950/65 px-3 py-1.5 rounded-full border border-slate-800/80">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
        Drag 3D Terrain • Click Camp 01–12 to Fly{hoveredId ? ` • ${hoveredId.toUpperCase()}` : ''}
      </div>
    </div>
  );
};
