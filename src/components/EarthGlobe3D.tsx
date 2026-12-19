import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as THREE from 'three';
import { Compass, MapPin } from 'lucide-react';

interface GlobeMarker {
  id: string;
  name: string;
  state: string;
  lat: number;
  lon: number;
}

const INDIA_GLOBE_MARKERS: GlobeMarker[] = [
  { id: 'leh-ladakh-mountains', name: 'Leh-Ladakh', state: 'Ladakh', lat: 34.15, lon: 77.57 },
  { id: 'manali-mountains', name: 'Manali', state: 'Himachal Pradesh', lat: 32.24, lon: 77.18 },
  { id: 'kedarnath-temple-temples', name: 'Kedarnath', state: 'Uttarakhand', lat: 30.73, lon: 79.06 },
  { id: 'taj-mahal-agra-historical', name: 'Taj Mahal', state: 'Uttar Pradesh', lat: 27.17, lon: 78.04 },
  { id: 'udaipur-luxury', name: 'Udaipur', state: 'Rajasthan', lat: 24.58, lon: 73.71 },
  { id: 'varanasi-spiritual', name: 'Varanasi', state: 'Uttar Pradesh', lat: 25.31, lon: 82.97 },
  { id: 'goa-beaches-beaches', name: 'Goa', state: 'Goa', lat: 15.29, lon: 74.12 },
  { id: 'alleppey-luxury', name: 'Alleppey', state: 'Kerala', lat: 9.49, lon: 76.33 },
  { id: 'living-root-bridges-unique', name: 'Meghalaya', state: 'Meghalaya', lat: 25.46, lon: 91.36 },
  { id: 'radhanagar-beach-beaches', name: 'Andaman', state: 'Andaman Islands', lat: 11.98, lon: 92.95 },
];

function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

/**
 * Generates high-detail procedural PBR textures for Earth (ocean, continents, mountain relief, clouds)
 */
function createProceduralEarthTextures(lowPower: boolean) {
  const width = lowPower ? 512 : 1024;
  const height = lowPower ? 256 : 512;

  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = width;
  albedoCanvas.height = height;
  const ctx = albedoCanvas.getContext('2d')!;

  // Deep luxury ocean gradient
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, '#091526');
  oceanGrad.addColorStop(0.5, '#0b223d');
  oceanGrad.addColorStop(1, '#081322');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle latitude/longitude grid on ocean
  ctx.strokeStyle = 'rgba(245, 158, 11, 0.08)';
  ctx.lineWidth = 1;
  for (let i = 1; i < 12; i++) {
    ctx.beginPath();
    ctx.moveTo((width / 12) * i, 0);
    ctx.lineTo((width / 12) * i, height);
    ctx.stroke();
  }
  for (let j = 1; j < 6; j++) {
    ctx.beginPath();
    ctx.moveTo(0, (height / 6) * j);
    ctx.lineTo(width, (height / 6) * j);
    ctx.stroke();
  }

  // Stylized realistic continental landmasses (with detailed Eurasia & India highlight)
  const drawLand = (pts: [number, number][], fill: string, glow?: string) => {
    ctx.beginPath();
    pts.forEach(([lon, lat], idx) => {
      const x = ((lon + 180) / 360) * width;
      const y = ((90 - lat) / 180) * height;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (glow) {
      ctx.strokeStyle = glow;
      ctx.lineWidth = lowPower ? 1.5 : 2.5;
      ctx.stroke();
    }
  };

  // Africa
  drawLand(
    [
      [-17, 15], [-5, 36], [10, 37], [33, 31], [43, 12], [51, 11],
      [40, -10], [32, -26], [20, -35], [12, -18], [9, 4], [-8, 5],
    ],
    '#1b2d2a',
    'rgba(245,158,11,0.22)'
  );

  // Europe + Asia
  drawLand(
    [
      [-9, 38], [-5, 48], [10, 56], [30, 68], [70, 72], [135, 68],
      [165, 60], [140, 42], [122, 30], [108, 12], [98, 16], [90, 22],
      [78, 8], [68, 23], [60, 25], [48, 30], [36, 36], [25, 38], [12, 44],
    ],
    '#1d312c',
    'rgba(245,158,11,0.25)'
  );

  // Highlighted India Subcontinent in warm golden-emerald terrain
  drawLand(
    [
      [68, 23], [73, 35], [78, 35], [88, 27], [96, 28], [92, 22],
      [86, 20], [80, 13], [77, 8], [74, 15], [72, 21],
    ],
    '#2f4a38',
    'rgba(255, 179, 0, 0.85)'
  );

  // Americas
  drawLand(
    [
      [-165, 65], [-130, 55], [-120, 35], [-105, 20], [-82, 9],
      [-75, 25], [-60, 48], [-80, 68], [-125, 70],
    ],
    '#1a2b28',
    'rgba(245,158,11,0.18)'
  );
  drawLand(
    [
      [-80, 9], [-62, 10], [-35, -6], [-40, -23], [-58, -38],
      [-70, -54], [-75, -40], [-81, -5],
    ],
    '#1b2d29',
    'rgba(245,158,11,0.18)'
  );

  // Australia
  drawLand(
    [
      [114, -22], [130, -12], [142, -11], [153, -28], [146, -38],
      [130, -32], [115, -34],
    ],
    '#22302a',
    'rgba(245,158,11,0.2)'
  );

  // Himalayan mountain snow caps & golden city lights
  for (let i = 0; i < (lowPower ? 90 : 220); i++) {
    const lon = 68 + Math.random() * 28;
    const lat = 26 + Math.random() * 10;
    const x = ((lon + 180) / 360) * width;
    const y = ((90 - lat) / 180) * height;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.45)' : 'rgba(245,158,11,0.38)';
    ctx.beginPath();
    ctx.arc(x, y, Math.random() * 2.2 + 0.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Cloud layer canvas
  const cloudCanvas = document.createElement('canvas');
  cloudCanvas.width = width;
  cloudCanvas.height = height;
  const cctx = cloudCanvas.getContext('2d')!;
  for (let i = 0; i < (lowPower ? 55 : 130); i++) {
    const cx = Math.random() * width;
    const cy = Math.random() * height;
    const rx = 25 + Math.random() * 65;
    const ry = 8 + Math.random() * 18;
    const grad = cctx.createRadialGradient(cx, cy, 2, cx, cy, rx);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.28)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    cctx.fillStyle = grad;
    cctx.beginPath();
    cctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    cctx.fill();
  }

  const albedoTex = new THREE.CanvasTexture(albedoCanvas);
  albedoTex.colorSpace = THREE.SRGBColorSpace;
  const cloudTex = new THREE.CanvasTexture(cloudCanvas);
  return { albedoTex, cloudTex };
}

export const EarthGlobe3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeMarker, setActiveMarker] = useState<GlobeMarker>(INDIA_GLOBE_MARKERS[0]);
  const [webglFailed, setWebglFailed] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isLowPower =
      window.innerWidth < 768 || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isLowPower,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isLowPower ? 1.25 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.3, 5.2);

    // PBR Cinematic Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambient);

    const sunLight = new THREE.DirectionalLight(0xffd599, 2.3);
    sunLight.position.set(6, 3, 5);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0xf59e0b, 1.4);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    const globeGroup = new THREE.Group();
    // Orient India toward the front camera initially
    globeGroup.rotation.y = -2.85;
    globeGroup.rotation.x = 0.32;
    scene.add(globeGroup);

    const { albedoTex, cloudTex } = createProceduralEarthTextures(Boolean(isLowPower));
    const segments = isLowPower ? 36 : 64;
    const radius = 1.85;

    // Earth Sphere (PBR)
    const earthGeo = new THREE.SphereGeometry(radius, segments, segments);
    const earthMat = new THREE.MeshStandardMaterial({
      map: albedoTex,
      roughness: 0.58,
      metalness: 0.18,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    globeGroup.add(earthMesh);

    // Animated Clouds Sphere
    const cloudGeo = new THREE.SphereGeometry(radius * 1.018, segments, segments);
    const cloudMat = new THREE.MeshStandardMaterial({
      map: cloudTex,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
    globeGroup.add(cloudMesh);

    // Golden-Amber Atmospheric Fresnel Halo
    const atmosGeo = new THREE.SphereGeometry(radius * 1.07, segments, segments);
    const atmosMat = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.68 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
          gl_FragColor = vec4(1.0, 0.62, 0.12, 1.0) * intensity * 1.25;
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
    });
    const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat);
    scene.add(atmosMesh);

    // Interactive 3D Destination Markers + Orbital Flight Arcs
    const markerMeshes: { mesh: THREE.Mesh; ring: THREE.Mesh; data: GlobeMarker }[] = [];
    const pinGeo = new THREE.SphereGeometry(0.042, 12, 12);
    const ringGeo = new THREE.RingGeometry(0.055, 0.082, 24);

    INDIA_GLOBE_MARKERS.forEach((m) => {
      const pos = latLonToVector3(m.lat, m.lon, radius * 1.015);
      const pinMat = new THREE.MeshStandardMaterial({
        color: 0xffb300,
        emissive: 0xff8f00,
        emissiveIntensity: 1.5,
      });
      const pin = new THREE.Mesh(pinGeo, pinMat);
      pin.position.copy(pos);
      pin.userData = m;
      globeGroup.add(pin);

      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xf59e0b,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.75,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(pos.clone().multiplyScalar(1.005));
      ring.lookAt(pos.clone().multiplyScalar(2));
      globeGroup.add(ring);

      markerMeshes.push({ mesh: pin, ring, data: m });
    });

    // Subtle 3D Travel Route Arcs between key India hubs
    const arcPairs: [number, number][] = [
      [0, 3], // Ladakh -> Taj Mahal
      [3, 4], // Taj Mahal -> Udaipur
      [4, 6], // Udaipur -> Goa
      [6, 7], // Goa -> Kerala
      [3, 8], // Taj Mahal -> Meghalaya
    ];
    const arcGeos: THREE.BufferGeometry[] = [];
    const arcMat = new THREE.LineBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.45,
    });
    arcPairs.forEach(([a, b]) => {
      const v1 = latLonToVector3(INDIA_GLOBE_MARKERS[a].lat, INDIA_GLOBE_MARKERS[a].lon, radius * 1.02);
      const v2 = latLonToVector3(INDIA_GLOBE_MARKERS[b].lat, INDIA_GLOBE_MARKERS[b].lon, radius * 1.02);
      const mid = v1.clone().add(v2).multiplyScalar(0.5).normalize().multiplyScalar(radius * 1.18);
      const curve = new THREE.QuadraticBezierCurve3(v1, mid, v2);
      const pts = curve.getPoints(32);
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      arcGeos.push(geo);
      globeGroup.add(new THREE.Line(geo, arcMat));
    });

    // Ambient 3D Starfield
    const starCount = isLowPower ? 180 : 450;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 8 + Math.random() * 14;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xfde68a,
      size: 0.045,
      transparent: true,
      opacity: 0.7,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Interactive Drag + Mouse Parallax + Raycast Marker Hover
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotX = 0.32;
    let targetRotY = -2.85;
    const mouse = new THREE.Vector2();
    const raycaster = new THREE.Raycaster();

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerUp = () => {
      isDragging = false;
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        targetRotY += dx * 0.006;
        targetRotX = Math.max(-0.9, Math.min(1.1, targetRotX + dy * 0.006));
        prevX = e.clientX;
        prevY = e.clientY;
      } else {
        raycaster.setFromCamera(mouse, camera);
        const hits = raycaster.intersectObjects(markerMeshes.map((m) => m.mesh));
        if (hits.length > 0) {
          const hitMarker = hits[0].object.userData as GlobeMarker;
          setActiveMarker(hitMarker);
          renderer.domElement.style.cursor = 'pointer';
        } else {
          renderer.domElement.style.cursor = 'grab';
        }
      }
    };
    const onClick = () => {
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(markerMeshes.map((m) => m.mesh));
      if (hits.length > 0) {
        const hitMarker = hits[0].object.userData as GlobeMarker;
        navigate(`/destinations/${hitMarker.id}`);
      }
    };

    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('pointermove', onPointerMove);
    dom.addEventListener('click', onClick);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (!isDragging) {
        targetRotY += 0.0018;
      }
      globeGroup.rotation.y += (targetRotY - globeGroup.rotation.y) * 0.08;
      globeGroup.rotation.x += (targetRotX - globeGroup.rotation.x) * 0.08;
      cloudMesh.rotation.y += 0.0007;
      stars.rotation.y -= 0.0003;

      // Subtle scroll-controlled camera depth
      const scrollFactor = Math.min(1, window.scrollY / 600);
      camera.position.z = 5.2 - scrollFactor * 0.45;

      // Pulse marker rings
      markerMeshes.forEach(({ ring }, idx) => {
        const s = 1 + Math.sin(elapsed * 2.8 + idx) * 0.22;
        ring.scale.set(s, s, 1);
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('pointermove', onPointerMove);
      dom.removeEventListener('click', onClick);
      window.removeEventListener('resize', onResize);

      earthGeo.dispose();
      earthMat.dispose();
      cloudGeo.dispose();
      cloudMat.dispose();
      atmosGeo.dispose();
      atmosMat.dispose();
      pinGeo.dispose();
      ringGeo.dispose();
      arcGeos.forEach((g) => g.dispose());
      arcMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      albedoTex.dispose();
      cloudTex.dispose();
      renderer.dispose();
    };
  }, [navigate]);

  if (webglFailed) {
    return (
      <div className="flex h-[360px] w-full flex-col items-center justify-center rounded-3xl border border-amber-500/30 bg-[#0d1017] p-6 text-center">
        <Compass className="h-12 w-12 animate-spin text-amber-400" style={{ animationDuration: '12s' }} />
        <p className="mt-3 text-sm font-bold text-white">Interactive India Globe</p>
        <p className="mt-1 text-xs text-slate-400">Lightweight mode active on this device.</p>
      </div>
    );
  }

  return (
    <div className="relative flex h-[340px] w-full flex-col items-center justify-center sm:h-[420px] lg:h-[470px]">
      <div ref={containerRef} className="h-full w-full" />

      {/* Interactive Floating Destination Pill */}
      <button
        type="button"
        onClick={() => navigate(`/destinations/${activeMarker.id}`)}
        className="group absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-amber-500/45 bg-black/75 px-4 py-2 text-xs text-white shadow-xl backdrop-blur-xl transition hover:border-amber-400 hover:bg-amber-500 hover:text-black"
      >
        <span className="flex h-2 w-2 rounded-full bg-amber-400 group-hover:bg-black" />
        <MapPin className="h-3.5 w-3.5 text-amber-400 group-hover:text-black" />
        <span className="font-bold">{activeMarker.name}</span>
        <span className="text-slate-400 group-hover:text-black/70">• {activeMarker.state}</span>
        <span className="ml-1 text-[10px] font-semibold uppercase tracking-wider text-amber-400 group-hover:text-black">
          Explore →
        </span>
      </button>

      {/* Drag Hint */}
      <span className="pointer-events-none absolute top-3 right-3 rounded-full border border-white/10 bg-black/50 px-3 py-1 text-[10px] font-medium text-slate-300 backdrop-blur-md">
        Drag to Rotate 3D Globe • Click Pins
      </span>
    </div>
  );
};
