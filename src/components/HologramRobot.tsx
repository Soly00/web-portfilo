import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface HologramRobotProps {
  isThinking?: boolean;
  avatarMode?: boolean; // When in avatarMode (chat icon), renders smaller and static on bottom
  scrollProgress?: number; // Normalized scroll progress (0 to 1) for real-time dynamic morphing
  interactionMode?: "standard" | "secure" | "cognitive" | "autonomous" | "corporate";
}

export const HologramRobot: React.FC<HologramRobotProps> = ({
  isThinking = false,
  avatarMode = false,
  scrollProgress = 0,
  interactionMode = "standard",
}) => {
  const [activeFlash, setActiveFlash] = useState<string | null>(null);

  // Keep track of interactionMode changes to trigger a 2-second physical portal frame flash
  useEffect(() => {
    if (interactionMode === "standard") return;
    setActiveFlash(interactionMode);
    const timer = setTimeout(() => {
      setActiveFlash(null);
    }, 2000);
    return () => clearTimeout(timer);
  }, [interactionMode]);

  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const interactionModeRef = useRef<"standard" | "secure" | "cognitive" | "autonomous" | "corporate">("standard");

  // Keep scroll progress context in a ref for thread-safe access in the requestAnimationFrame loop
  useEffect(() => {
    scrollProgressRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    interactionModeRef.current = interactionMode;
  }, [interactionMode]);

  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const requestRef = useRef<number | null>(null);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Refs for animated objects
  const robotGroupRef = useRef<THREE.Group | null>(null);
  const innerCoreRef = useRef<THREE.Mesh | null>(null);
  const scannerRef = useRef<THREE.Mesh | null>(null);
  const pointsRef = useRef<THREE.Points | null>(null);
  const ring1Ref = useRef<THREE.Mesh | null>(null);
  const ring2Ref = useRef<THREE.Mesh | null>(null);
  const beamRef = useRef<THREE.Mesh | null>(null);

  // Material refs for dynamic color modifications based on interactions
  const outerMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const coreMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const scanMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const leftEyeRef = useRef<THREE.Mesh | null>(null);
  const rightEyeRef = useRef<THREE.Mesh | null>(null);
  const eyeMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const ring1MatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const ring2MatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const beamMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const particlesMatRef = useRef<THREE.PointsMaterial | null>(null);

  // Tracks global mouse coordinates
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      // Normalize mouse coordinates (-1 to 1)
      mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth || 400;
    const height = containerRef.current.clientHeight || 400;

    // 1. Scene & Transparent Background
    const scene = new THREE.Scene();

    // 2. Camera Setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    // Move closer or further based on avatarMode
    camera.position.z = avatarMode ? 5.2 : 6.0;

    // 3. WebGL Renderer with Alpha
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 4. Lighting (Cinematic Cyberpunk Palette)
    const ambientLight = new THREE.AmbientLight(0x0a0a24, 1.5);
    scene.add(ambientLight);

    const cyanLight = new THREE.DirectionalLight(0x00f0ff, 3.5);
    cyanLight.position.set(5, 5, 5);
    scene.add(cyanLight);

    const purpleLight = new THREE.DirectionalLight(0xbd00ff, 3.5);
    purpleLight.position.set(-5, 3, -5);
    scene.add(purpleLight);

    const pointLight = new THREE.PointLight(0xff00aa, 3, 10);
    pointLight.position.set(0, 0, 0);
    scene.add(pointLight);

    // 5. Robot Assistant Group Layout
    const robotGroup = new THREE.Group();
    robotGroupRef.current = robotGroup;
    scene.add(robotGroup);

    // 5a. Holographic Helmet Shell
    // Let's build a futuristic icosahedron wireframe shell representing the head
    const outerGeo = new THREE.IcosahedronGeometry(1.2, 2);
    // Wireframe for the matrix holo look
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const outerHelmet = new THREE.Mesh(outerGeo, outerMat);
    robotGroup.add(outerHelmet);

    // Solid inner faces for metallic look
    const innerHelmetMat = new THREE.MeshPhysicalMaterial({
      color: 0x000c24,
      roughness: 0.1,
      metalness: 0.9,
      transmission: 0.6,
      transparent: true,
      opacity: 0.85,
      thickness: 0.5,
      clearcoat: 1.0,
    });
    const innerHelmet = new THREE.Mesh(outerGeo, innerHelmetMat);
    robotGroup.add(innerHelmet);

    // 5b. Inner Neural Core (Pulsing Heart)
    const coreGeo = new THREE.SphereGeometry(0.48, 32, 32);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xbd00ff,
      transparent: true,
      opacity: 0.95,
    });
    const innerCore = new THREE.Mesh(coreGeo, coreMat);
    innerCoreRef.current = innerCore;
    robotGroup.add(innerCore);

    // 5c. Holographic Scanner Ring (Swipes up/down)
    const scanGeo = new THREE.RingGeometry(1.35, 1.4, 32);
    const scanMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.75,
    });
    const scanner = new THREE.Mesh(scanGeo, scanMat);
    scanner.rotation.x = Math.PI / 2;
    scannerRef.current = scanner;
    robotGroup.add(scanner);

    // 5d. Dual Robot Laser Eyes (horizontal capsules)
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(0, 0.2, 0.9);

    const eyeGeo = new THREE.SphereGeometry(0.12, 16, 16);
    const eyeMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
    });

    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.x = -0.32;
    leftEye.scale.set(1.5, 0.4, 0.6); // squashed futuristic cybernetic look

    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.x = 0.32;
    rightEye.scale.set(1.5, 0.4, 0.6);

    // Eye visor panel (translucent black glass protecting eyes)
    const visorGeo = new THREE.BoxGeometry(1.0, 0.25, 0.1);
    const visorMat = new THREE.MeshPhysicalMaterial({
      color: 0x0a0a14,
      roughness: 0.05,
      transparent: true,
      opacity: 0.9,
    });
    const visor = new THREE.Mesh(visorGeo, visorMat);
    visor.position.set(0, 0.2, 0.88);
    robotGroup.add(visor);

    eyeGroup.add(leftEye, rightEye);
    robotGroup.add(eyeGroup);

    // 5e. Planetary Orbit Rings
    const ring1Geo = new THREE.TorusGeometry(1.8, 0.025, 8, 80);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.45,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 3;
    ring1Ref.current = ring1;
    robotGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.1, 0.015, 8, 80);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xbd00ff,
      transparent: true,
      opacity: 0.35,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI / 4;
    ring2Ref.current = ring2;
    robotGroup.add(ring2);

    // 5f. Hologram Projection Beam under robot (light cone)
    const beamGeo = new THREE.ConeGeometry(1.2, 2.5, 32, 1, true); // open ended
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.06,
      side: THREE.DoubleSide,
    });
    const beam = new THREE.Mesh(beamGeo, beamMat);
    beam.position.y = -2.0;
    beam.rotation.x = Math.PI; // Inverted pointing down
    beamRef.current = beam;
    robotGroup.add(beam);

    // 6. Memory Spark Particles
    const particleCount = avatarMode ? 50 : 130;
    const particlesGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      // Cylindrical distribution around robot helper
      const theta = Math.random() * Math.PI * 2;
      const radius = 1.3 + Math.random() * 1.5;
      positions[i * 3] = Math.cos(theta) * radius;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 4.0;
      positions[i * 3 + 2] = Math.sin(theta) * radius;
      speeds[i] = 0.01 + Math.random() * 0.02;
    }

    particlesGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const particleTexture = createParticleTexture();
    const particlesMat = new THREE.PointsMaterial({
      color: 0x00f0ff,
      size: 0.08,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      map: particleTexture,
      depthWrite: false,
    });

    const particles = new THREE.Points(particlesGeo, particlesMat);
    pointsRef.current = particles;
    scene.add(particles);

    // Helper canvas texture generator for smoother round glowing particle dots
    function createParticleTexture() {
      const pCanvas = document.createElement("canvas");
      pCanvas.width = 16;
      pCanvas.height = 16;
      const ctx = pCanvas.getContext("2d");
      if (ctx) {
        const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
        gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
        gradient.addColorStop(0.3, "rgba(0, 240, 255, 0.8)");
        gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 16, 16);
      }
      const texture = new THREE.CanvasTexture(pCanvas);
      return texture;
    }

    // Assign material refs for live interactive updates
    outerMatRef.current = outerMat;
    coreMatRef.current = coreMat;
    scanMatRef.current = scanMat;
    leftEyeRef.current = leftEye;
    rightEyeRef.current = rightEye;
    eyeMatRef.current = eyeMat;
    ring1MatRef.current = ring1Mat;
    ring2MatRef.current = ring2Mat;
    beamMatRef.current = beamMat;
    particlesMatRef.current = particlesMat;

    // 7. Render Animation Loop
    let clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();
      const delta = clock.getDelta();

      const currentScroll = scrollProgressRef.current;
      const mode = interactionModeRef.current;

      // Basic multipliers and theme colors based on the interactive response mode:
      let modeSpeedMult = 1.0;
      let modeScaleMult = 1.0;
      let coreColor = 0xbd00ff; // standard purple
      let accentColor = 0x00f0ff; // standard cyan
      let ring2Color = 0xbd00ff;

      if (mode === "secure") {
        modeSpeedMult = 2.5; 
        modeScaleMult = 1.15;
        coreColor = 0xff3300; // alert fiery crimson
        accentColor = 0xff003c; // alert crimson red
        ring2Color = 0xff003c;
      } else if (mode === "cognitive") {
        modeSpeedMult = 1.8;
        modeScaleMult = 1.35; // Core expands inside
        coreColor = 0x00ffcc; // teal intelligence flash
        accentColor = 0xffd700; // golden helmet/eyes
        ring2Color = 0x00ffcc;
      } else if (mode === "autonomous") {
        modeSpeedMult = 3.2; // super fast automation
        modeScaleMult = 1.05;
        coreColor = 0x004411; // deep neon green emerald core
        accentColor = 0x00ff66; // robotic active matrix green
        ring2Color = 0x00ffaa;
      } else if (mode === "corporate") {
        modeSpeedMult = 1.4;
        modeScaleMult = 1.1;
        // Spectrum color cycling wave directly based on elapsed time
        const cycle = (elapsedTime * 2) % (Math.PI * 2);
        const r = Math.sin(cycle) * 127 + 128;
        const g = Math.sin(cycle + 2) * 127 + 128;
        const b = Math.sin(cycle + 4) * 127 + 128;
        coreColor = (Math.floor(r) << 16) + (Math.floor(g) << 8) + Math.floor(b);
        accentColor = (Math.floor(b) << 16) + (Math.floor(r) << 8) + Math.floor(g);
        ring2Color = accentColor;
      }

      // Slow down/speed up multipliers based on thinking neural state + scroll velocity + interactive mode
      const speedMult = (isThinking ? 4.2 : 1.0) * (1.0 + currentScroll * 3.0) * modeSpeedMult;
      const scaleMult = (isThinking ? 1.25 : 1.0) * modeScaleMult;

      // 7a. Smooth Mouse-Guided Rotation (Parallax)
      // Lerp mouse target for beautiful high-end cinematic trailing lag
      const targetRotX = mouseRef.current.y * (avatarMode ? 0.2 : 0.45);
      const targetRotY = mouseRef.current.x * (avatarMode ? 0.25 : 0.5);

      robotGroup.rotation.x += (targetRotX - robotGroup.rotation.x) * 0.08;
      robotGroup.rotation.y += (targetRotY - robotGroup.rotation.y) * 0.08;

      // Dynamic tilt based on scroll progress (adding secondary rotation dimension)
      robotGroup.rotation.z = currentScroll * 0.8;

      // 7b. Natural Floating / Breathing Animation
      // Base float
      robotGroup.position.y =
        Math.sin(elapsedTime * 1.5) * (avatarMode ? 0.06 : 0.15) - currentScroll * 0.5;

      // Core neural heartbeat pulsing - gets faster and more volatile as you scroll, and modes alter heartbeat speeds
      if (innerCoreRef.current) {
        const pulseSpeed = isThinking ? 18 : (3 + currentScroll * 15 + (mode === "secure" ? 12 : mode === "cognitive" ? 6 : 0));
        const pulseAmp = 0.12 * scaleMult * (1.0 + currentScroll * 0.5);
        const pulse = 1.0 + Math.sin(elapsedTime * pulseSpeed) * pulseAmp;
        innerCoreRef.current.scale.set(pulse, pulse, pulse);
        
        // Dynamic thinking or scroll color shift
        const coreMat = innerCoreRef.current.material as THREE.MeshBasicMaterial;
        if (isThinking) {
          coreMat.color.setHex(
            Math.sin(elapsedTime * 30) > 0 ? 0xff0055 : coreColor
          );
        } else if (currentScroll > 0.1 && mode === "standard") {
          // Heat up core to neon pink/orange at max scroll
          coreMat.color.setHex(0xff007a);
        } else {
          coreMat.color.setHex(coreColor);
        }
      }

      // Morph outer helmet wireframe as shield state (it expands outwards, glows brighter, and colors match state)
      if (outerHelmet && outerMat) {
        const pulseScale = mode === "secure" ? (1.1 + Math.sin(elapsedTime * 12) * 0.08) : 1.0;
        const helmetScale = (1.0 + currentScroll * 0.35) * pulseScale;
        outerHelmet.scale.set(helmetScale, helmetScale, helmetScale);
        outerMat.opacity = (mode === "secure" || mode === "cognitive") ? 0.55 : (0.28 + currentScroll * 0.52);
        outerMat.color.setHex(accentColor);
      }

      // Transforming laser eyes (slits in secure alert mode, flares in cognitive brain mode)
      if (leftEyeRef.current && rightEyeRef.current) {
        if (mode === "secure") {
          leftEyeRef.current.scale.set(2.0, 0.15, 0.6);
          rightEyeRef.current.scale.set(2.0, 0.15, 0.6);
        } else if (mode === "cognitive") {
          leftEyeRef.current.scale.set(1.5, 0.8, 0.7);
          rightEyeRef.current.scale.set(1.5, 0.8, 0.7);
        } else {
          leftEyeRef.current.scale.set(1.5, 0.4, 0.6);
          rightEyeRef.current.scale.set(1.5, 0.4, 0.6);
        }
      }

      // 7c. Scanner Ring slide cycle
      if (scannerRef.current) {
        scannerRef.current.position.y = Math.sin(elapsedTime * 2.5 * speedMult) * 0.9;
        // Keep scanner pointing flat
        scannerRef.current.rotation.x = Math.PI / 2;
        // Make scanner ring scale out at scroll threshold
        const ringScale = 1.0 + currentScroll * 0.4;
        scannerRef.current.scale.set(ringScale, ringScale, 1);

        if (scanMatRef.current) {
          scanMatRef.current.color.setHex(accentColor);
        }
      }

      // 7d. Rings Orbit Rotation (orbits speed up and tilt outward) and colors match interaction mode
      if (ring1Ref.current) {
        ring1Ref.current.rotation.z += 0.008 * speedMult;
        ring1Ref.current.rotation.y += 0.004 * speedMult;
        ring1Ref.current.scale.setScalar(1.0 + currentScroll * 0.15);
      }
      if (ring2Ref.current) {
        ring2Ref.current.rotation.z -= 0.012 * speedMult;
        ring2Ref.current.rotation.x += 0.005 * speedMult;
        ring2Ref.current.scale.setScalar(1.0 + currentScroll * 0.25);
      }

      // Modify materials for Orbit Rings & Eyes
      if (ring1MatRef.current) ring1MatRef.current.color.setHex(accentColor);
      if (ring2MatRef.current) ring2MatRef.current.color.setHex(ring2Color);
      if (eyeMatRef.current) eyeMatRef.current.color.setHex(accentColor);

      // 7e. Projector Beam rotate & ripple (Beam scales down and closes up like lens aperture)
      if (beamRef.current) {
        beamRef.current.rotation.y = elapsedTime * 0.3;
        const beamScale = (0.95 + Math.sin(elapsedTime * 6) * 0.05) * (1.0 - currentScroll * 0.8);
        beamRef.current.scale.set(beamScale, 1.0 - currentScroll * 0.6, beamScale);
        if (beamMatRef.current) {
          beamMatRef.current.color.setHex(accentColor);
        }
      }

      // 7f. Float Particles Animation with Neural Suction / Swirling Vortex & Gravity Physics on scroll
      if (pointsRef.current) {
        const positionsArr = pointsRef.current.geometry.attributes.position.array as Float32Array;
        if (particlesMatRef.current) {
          particlesMatRef.current.color.setHex(accentColor);
          
          // Varying particle sizes based on scroll progress and interaction mode
          let baseSize = 0.08;
          if (mode === "secure") {
            // Highly intense, small, fast-flickering sparks
            baseSize = 0.05 + Math.sin(elapsedTime * 25) * 0.02;
          } else if (mode === "cognitive") {
            // Large, slow swelling psychic glowing spheres
            baseSize = 0.14 + Math.sin(elapsedTime * 6) * 0.04;
          } else if (mode === "autonomous") {
            // Middle-sized, rapid energizing beads
            baseSize = 0.09 + Math.sin(elapsedTime * 18) * 0.03;
          } else if (mode === "corporate") {
            // Smoothly cycling sizing wave
            baseSize = 0.08 + Math.sin(elapsedTime * 4) * 0.03;
          } else {
            // Smooth breath oscillation based on scroll progress
            baseSize = (0.08 + Math.sin(elapsedTime * 3.5) * 0.02) * (1.0 + currentScroll * 0.8);
          }
          particlesMatRef.current.size = baseSize;
          
          // Opacity variation
          particlesMatRef.current.opacity = mode === "secure" ? 0.85 : (0.5 + currentScroll * 0.35);
        }

        for (let i = 0; i < particleCount; i++) {
          // Drift particles upward faster when scrolling / depending on mode
          const upSpeed = speeds[i] * speedMult * (1.0 + currentScroll * 4.0) * (mode === "autonomous" ? 2.2 : 1.0);
          positionsArr[i * 3 + 1] += upSpeed;
          
          // Loop core particle back to bottom
          if (positionsArr[i * 3 + 1] > 2.5) {
            positionsArr[i * 3 + 1] = -2.5;
          }

          // Swirl orbital rotation around the Y-axis (creating a dynamic stellar dust disc)
          let x = positionsArr[i * 3];
          let z = positionsArr[i * 3 + 2];
          let dist = Math.sqrt(x * x + z * z);
          
          if (dist > 0.01) {
            const baseAngleSpeed = 0.004 + (speeds[i] * 0.2);
            const orbitSpeed = baseAngleSpeed * (1.0 + currentScroll * 6.0) * (mode === "autonomous" ? 4.0 : mode === "cognitive" ? 2.5 : 1.0);
            
            const cosAngle = Math.cos(orbitSpeed);
            const sinAngle = Math.sin(orbitSpeed);
            const rx = x * cosAngle - z * sinAngle;
            const rz = x * sinAngle + z * cosAngle;
            
            x = rx;
            z = rz;
          }

          // Micro gravity vortex sucking stars into neural node on scroll or cognitive/secure modes
          if (currentScroll > 0.05 || mode === "cognitive" || mode === "secure") {
            const pullFactor = (currentScroll * 0.045) + (mode === "cognitive" ? 0.025 : mode === "secure" ? 0.015 : 0);
            if (dist > 0.25) {
              x -= (x / dist) * pullFactor;
              z -= (z / dist) * pullFactor;
            } else {
              // Reset of sucked-in particles to maintain a continuous, gorgeous outer field
              const theta = Math.random() * Math.PI * 2;
              const outerRadius = 1.3 + Math.random() * 1.5;
              x = Math.cos(theta) * outerRadius;
              z = Math.sin(theta) * outerRadius;
              positionsArr[i * 3 + 1] = -2.5; // Send back to base for structured recycle
            }
          } else {
            // Subtle sideways sway when stationary
            x += Math.sin(elapsedTime * 1.5 + i) * 0.0018;
          }

          positionsArr[i * 3] = x;
          positionsArr[i * 3 + 2] = z;
        }
        pointsRef.current.geometry.attributes.position.needsUpdate = true;
      }

      // 7g. Sub-orbital shake glitching when thinking or in secure mode alert state
      if (isThinking || mode === "secure") {
        const shakeAmp = mode === "secure" ? 0.045 : 0.035;
        robotGroup.position.x = (Math.random() - 0.5) * shakeAmp;
        robotGroup.position.z = (Math.random() - 0.5) * shakeAmp;
      } else {
        robotGroup.position.x = 0;
        robotGroup.position.z = 0;
      }

      renderer.render(scene, camera);
      requestRef.current = requestAnimationFrame(animate);
    };

    animate();

    // 8. Element Resizer Observer
    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current) return;
      const newWidth = containerRef.current.clientWidth;
      const newHeight = containerRef.current.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      rendererRef.current.setSize(newWidth, newHeight);
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(containerRef.current);

    // 9. Unmount Cleanup
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      resizeObserver.disconnect();
      
      // Dispose Geometries + Materials to prevent WebGL memory leakage
      outerGeo.dispose();
      outerMat.dispose();
      innerHelmetMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      scanGeo.dispose();
      scanMat.dispose();
      eyeGeo.dispose();
      eyeMat.dispose();
      visorGeo.dispose();
      visorMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      beamGeo.dispose();
      beamMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      particleTexture.dispose();

      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, [isThinking, avatarMode]);

  const getFlashStyle = () => {
    if (!activeFlash) return "opacity-0 scale-95 border-transparent";
    switch (activeFlash) {
      case "secure":
        return "opacity-100 scale-100 border-red-500/70 shadow-[inset_0_0_18px_rgba(239,68,68,0.3),_0_0_15px_rgba(239,68,68,0.3)] text-red-400";
      case "cognitive":
        return "opacity-100 scale-100 border-cyan-400/70 shadow-[inset_0_0_18px_rgba(34,211,238,0.3),_0_0_15px_rgba(34,211,238,0.3)] text-cyan-400";
      case "autonomous":
        return "opacity-100 scale-100 border-emerald-400/70 shadow-[inset_0_0_18px_rgba(52,211,153,0.3),_0_0_15px_rgba(52,211,153,0.3)] text-emerald-400";
      case "corporate":
        return "opacity-100 scale-100 border-purple-400/70 shadow-[inset_0_0_18px_rgba(168,85,247,0.3),_0_0_15px_rgba(168,85,247,0.3)] text-purple-400";
      default:
        return "opacity-0 scale-95 border-transparent";
    }
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
      {/* Laser projector grid glow baseline (Only renders in standard big mode) */}
      {!avatarMode && (
        <div className="absolute bottom-[10%] w-[180px] h-[40px] rounded-full bg-cyan-500/20 blur-xl animate-pulse pointer-events-none" />
      )}
      
      {/* Dynamic Interaction Flash Border Ring */}
      <div 
        className={`absolute transition-all duration-500 ease-out z-10 pointer-events-none ${
          avatarMode ? "inset-0.5 rounded-full border-2" : "inset-4 rounded-3xl border-2"
        } ${getFlashStyle()}`}
      >
        {activeFlash && !avatarMode && (
          <div className="absolute top-2 left-3 px-1.5 py-0.5 bg-slate-950/85 border border-current rounded font-mono text-[8px] uppercase tracking-wider animate-pulse">
            Neural Alert: {activeFlash} active
          </div>
        )}
      </div>

      <div
        ref={containerRef}
        className="w-full h-full cursor-grab active:cursor-grabbing pointer-events-auto"
        id={`hologram_containment_${avatarMode ? 'mini' : 'hero'}`}
      />
    </div>
  );
};
