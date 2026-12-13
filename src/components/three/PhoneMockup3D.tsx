import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type PhoneScreenId = 'donate' | 'impact' | 'store' | 'map';

interface Props {
  activeScreen: PhoneScreenId;
}

function renderScreenCanvas(screen: PhoneScreenId): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  // Clean Warm Ivory App Screen Background
  ctx.fillStyle = '#FBF8F2';
  ctx.fillRect(0, 0, 512, 1024);

  // Top Status & Brand Header
  ctx.fillStyle = '#1E2A5A';
  ctx.fillRect(0, 0, 512, 170);

  ctx.fillStyle = '#F2A900';
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText('SEVAGRAHA', 36, 78);

  ctx.fillStyle = '#E2E8F0';
  ctx.font = '18px sans-serif';
  ctx.fillText('Seva + Artha + LOKATION', 36, 112);

  const screenMeta: Record<
    PhoneScreenId,
    { badge: string; accent: string; title: string; cards: Array<{ h: string; s: string }> }
  > = {
    donate: {
      badge: 'SEVARTHA • 0% FEE',
      accent: '#2E8B57',
      title: 'Verified Cause Nearby',
      cards: [
        { h: 'Annapurna Community Kitchen', s: 'DIGIPIN 48K-9P2-7M1X • 1.2 km' },
        { h: 'Donate ₹500 • Instant UPI', s: '80G Receipt & Live Milestone Proof' },
        { h: 'Volunteer Hours: Sunday 8 AM', s: 'QR Check-in • Verified Certificate' },
      ],
    },
    impact: {
      badge: 'IMPACT LEDGER',
      accent: '#F2A900',
      title: 'Your Verified Seva Record',
      cards: [
        { h: 'Sevartha Contributions', s: '100% Tracked to Beneficiary Milestone' },
        { h: 'Local Artisans Supported', s: 'Direct UPI Settlement • Zero Middlemen' },
        { h: 'Independent Outflow Audit', s: 'Transparent Public Ledger Verification' },
      ],
    },
    store: {
      badge: 'LOKARTHA • LOCAL',
      accent: '#C85A32',
      title: 'Artisans & Farmers Near You',
      cards: [
        { h: 'Kaveri Women Handloom SHG', s: 'Channapatna Craft • Direct Price' },
        { h: 'Sahyadri Organic FPO Millets', s: 'Fresh Harvest • Local Pickup / Delivery' },
        { h: 'Verified Local Services & IT', s: 'Trusted Community Professionals' },
      ],
    },
    map: {
      badge: 'LOKATION • DIGIPIN',
      accent: '#1E2A5A',
      title: '4m × 4m Grid Discovery',
      cards: [
        { h: 'Active Grid: 48K-9P2-7M1X', s: 'Causes • Needs • Volunteers • Sellers' },
        { h: 'Ward 154 Community Kitchen', s: '240m away • 4 Volunteers Needed' },
        { h: 'Handloom Cooperative Store', s: '680m away • Open Now' },
      ],
    },
  };

  const meta = screenMeta[screen];

  // Pill badge
  ctx.fillStyle = meta.accent;
  ctx.beginPath();
  ctx.roundRect(36, 206, 260, 44, 22);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText(meta.badge, 56, 235);

  // Screen Title
  ctx.fillStyle = '#151D3B';
  ctx.font = 'bold 34px sans-serif';
  ctx.fillText(meta.title, 36, 305);

  // Cards
  meta.cards.forEach((c, idx) => {
    const y = 350 + idx * 175;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(36, y, 440, 145, 22);
    ctx.fill();
    ctx.strokeStyle = 'rgba(30, 42, 90, 0.14)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = meta.accent;
    ctx.fillRect(36, y + 26, 8, 92);

    ctx.fillStyle = '#1E2A5A';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(c.h, 64, y + 62);

    ctx.fillStyle = '#475569';
    ctx.font = '19px sans-serif';
    ctx.fillText(c.s, 64, y + 104);
  });

  // Bottom CTA Bar
  ctx.fillStyle = meta.accent;
  ctx.beginPath();
  ctx.roundRect(36, 900, 440, 74, 20);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText('Confirm with UPI / DigiLocker →', 74, 945);

  return canvas;
}

export const PhoneMockup3D: React.FC<Props> = ({ activeScreen }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const screenMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const targetTiltRef = useRef({ x: 0.08, y: -0.28 });

  useEffect(() => {
    if (screenMatRef.current) {
      const tex = new THREE.CanvasTexture(renderScreenCanvas(activeScreen));
      tex.colorSpace = THREE.SRGBColorSpace;
      screenMatRef.current.map = tex;
      screenMatRef.current.needsUpdate = true;
    }
    const tiltMap: Record<PhoneScreenId, { x: number; y: number }> = {
      donate: { x: 0.06, y: -0.32 },
      impact: { x: 0.1, y: 0.26 },
      store: { x: -0.05, y: -0.24 },
      map: { x: 0.08, y: 0.34 },
    };
    targetTiltRef.current = tiltMap[activeScreen];
  }, [activeScreen]);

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
    const h = container.clientHeight || 480;
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 50);
    camera.position.set(0, 0.2, 6.2);

    const ambient = new THREE.AmbientLight(0xffffff, 1.1);
    scene.add(ambient);
    const key = new THREE.DirectionalLight(0xfff1d6, 1.6);
    key.position.set(4, 5, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x38bdf8, 0.8);
    rim.position.set(-4, -2, 3);
    scene.add(rim);

    const phoneGroup = new THREE.Group();
    scene.add(phoneGroup);

    // Titanium / Deep Indigo Body
    const bodyGeo = new THREE.BoxGeometry(1.86, 3.74, 0.14);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x1e2a5a,
      metalness: 0.72,
      roughness: 0.22,
    });
    phoneGroup.add(new THREE.Mesh(bodyGeo, bodyMat));

    // Saffron Bezel Accent
    const rimGeo = new THREE.BoxGeometry(1.9, 3.78, 0.08);
    const rimMat = new THREE.MeshStandardMaterial({
      color: 0xf2a900,
      metalness: 0.8,
      roughness: 0.25,
    });
    phoneGroup.add(new THREE.Mesh(rimGeo, rimMat));

    // High-DPI Dynamic Screen Mesh
    const screenTex = new THREE.CanvasTexture(renderScreenCanvas(activeScreen));
    screenTex.colorSpace = THREE.SRGBColorSpace;
    const screenGeo = new THREE.PlaneGeometry(1.7, 3.54);
    const screenMat = new THREE.MeshBasicMaterial({ map: screenTex });
    screenMatRef.current = screenMat;
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.z = 0.075;
    phoneGroup.add(screenMesh);

    // Ground reflection shadow disc
    const shadowGeo = new THREE.CircleGeometry(1.5, 48);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x1e2a5a,
      transparent: true,
      opacity: 0.14,
    });
    const shadow = new THREE.Mesh(shadowGeo, shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -2.25;
    scene.add(shadow);

    let pointerOffset = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointerOffset = { x: ny * 0.14, y: nx * 0.28 };
    };
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    const onResize = () => {
      if (!container) return;
      const cw = container.clientWidth || 380;
      const ch = container.clientHeight || 480;
      camera.aspect = cw / ch;
      camera.updateProjectionMatrix();
      renderer.setSize(cw, ch);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      phoneGroup.position.y = Math.sin(t * 1.6) * 0.08;
      phoneGroup.rotation.x +=
        (targetTiltRef.current.x + pointerOffset.x - phoneGroup.rotation.x) * 0.07;
      phoneGroup.rotation.y +=
        (targetTiltRef.current.y + pointerOffset.y + Math.sin(t * 0.7) * 0.08 - phoneGroup.rotation.y) *
        0.06;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="w-full h-[420px] sm:h-[480px]" />;
};
