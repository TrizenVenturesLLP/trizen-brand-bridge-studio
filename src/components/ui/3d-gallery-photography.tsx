import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

interface GalleryImage {
  src: string;
  title: string;
  href: string;
}

const createClothMaterial = () => {
  return new THREE.ShaderMaterial({
    transparent: true,
    uniforms: {
      map: { value: null },
      opacity: { value: 1.0 },
      blurAmount: { value: 0.0 },
      scrollForce: { value: 0.0 },
      time: { value: 0.0 },
      isHovered: { value: 0.0 },
    },
    vertexShader: `
      uniform float scrollForce;
      uniform float time;
      uniform float isHovered;
      varying vec2 vUv;
      varying vec3 vNormal;
      
      void main() {
        vUv = uv;
        vNormal = normal;
        
        vec3 pos = position;
        
        // Create smooth curving based on scroll force
        float curveIntensity = scrollForce * 0.3;
        
        // Base curve across the plane based on distance from center
        float distanceFromCenter = length(pos.xy);
        float curve = distanceFromCenter * distanceFromCenter * curveIntensity;
        
        // Add gentle cloth-like ripples
        float ripple1 = sin(pos.x * 2.0 + scrollForce * 3.0) * 0.02;
        float ripple2 = sin(pos.y * 2.5 + scrollForce * 2.0) * 0.015;
        float clothEffect = (ripple1 + ripple2) * abs(curveIntensity) * 2.0;
        
        // Flag waving effect when hovered
        float flagWave = 0.0;
        if (isHovered > 0.5) {
          // Create flag-like wave from left to right
          float wavePhase = pos.x * 3.0 + time * 8.0;
          float waveAmplitude = sin(wavePhase) * 0.1;
          // Damping effect - stronger wave on the right side (free edge)
          float dampening = smoothstep(-0.5, 0.5, pos.x);
          flagWave = waveAmplitude * dampening;
          
          // Add secondary smaller waves for more realistic flag motion
          float secondaryWave = sin(pos.x * 5.0 + time * 12.0) * 0.03 * dampening;
          flagWave += secondaryWave;
        }
        
        // Apply Z displacement for curving effect (inverted) with cloth ripples and flag wave
        pos.z -= (curve + clothEffect + flagWave);
        
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D map;
      uniform float opacity;
      uniform float blurAmount;
      uniform float scrollForce;
      varying vec2 vUv;
      varying vec3 vNormal;
      
      void main() {
        vec4 color = texture2D(map, vUv);
        
        // Simple blur approximation
        if (blurAmount > 0.0) {
          vec2 texelSize = 1.0 / vec2(textureSize(map, 0));
          vec4 blurred = vec4(0.0);
          float total = 0.0;
          
          for (float x = -2.0; x <= 2.0; x += 1.0) {
            for (float y = -2.0; y <= 2.0; y += 1.0) {
              vec2 offset = vec2(x, y) * texelSize * blurAmount;
              float weight = 1.0 / (1.0 + length(vec2(x, y)));
              blurred += texture2D(map, vUv + offset) * weight;
              total += weight;
            }
          }
          color = blurred / total;
        }
        
        // Add subtle lighting effect based on curving
        float curveHighlight = abs(scrollForce) * 0.05;
        color.rgb += vec3(curveHighlight * 0.1);
        
        gl_FragColor = vec4(color.rgb, color.a * opacity);
      }
    `,
  });
};

function GalleryScene({ images }: { images: GalleryImage[] }) {
  const textures = useTexture(images.map((image) => image.src));
  const { gl, size } = useThree();
  const meshes = useRef<Array<THREE.Mesh | null>>([]);
  const movement = useRef({ depth: 0, targetDepth: 0, velocity: 0 });
  const materials = useMemo(() => images.map(() => createClothMaterial()), [images]);

  useEffect(() => () => materials.forEach((material) => material.dispose()), [materials]);

  useEffect(() => {
    const canvas = gl.domElement;
    const scrollSection = canvas.closest<HTMLElement>("[data-gallery-scroll-section]");
    const isSectionCentered = () => {
      if (!scrollSection) return false;
      const bounds = scrollSection.getBoundingClientRect();
      const tolerance = Math.max(24, window.innerHeight * 0.02);
      return (
        Math.abs(bounds.height - window.innerHeight) <= tolerance &&
        Math.abs(bounds.top + bounds.height / 2 - window.innerHeight / 2) <= tolerance
      );
    };
    const input = (amount: number) => {
      movement.current.targetDepth = THREE.MathUtils.clamp(
        movement.current.targetDepth + amount,
        0,
        32,
      );
    };
    const wheel = (event: WheelEvent) => {
      if (event.ctrlKey || !isSectionCentered()) return;
      const motion = movement.current;
      const atStart = motion.depth <= 0.01 && motion.targetDepth <= 0.01;
      const atEnd = motion.depth >= 31.99 && motion.targetDepth >= 31.99;
      if ((event.deltaY < 0 && atStart) || (event.deltaY > 0 && atEnd)) return;
      event.preventDefault();
      input(event.deltaY * 0.012);
    };
    const key = (event: KeyboardEvent) => {
      if (
        !isSectionCentered() ||
        !["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(event.key)
      )
        return;
      const motion = movement.current;
      const forward = ["ArrowRight", "ArrowDown"].includes(event.key);
      if (
        (forward && motion.depth >= 31.99 && motion.targetDepth >= 31.99) ||
        (!forward && motion.depth <= 0.01 && motion.targetDepth <= 0.01)
      )
        return;
      event.preventDefault();
      input(forward ? 2 : -2);
    };
    let lastY = 0;
    const start = (event: TouchEvent) => {
      lastY = event.touches[0].clientY;
    };
    const drag = (event: TouchEvent) => {
      const y = event.touches[0].clientY;
      const amount = lastY - y;
      lastY = y;
      if (!isSectionCentered()) return;
      const motion = movement.current;
      const atStart = motion.depth <= 0.01 && motion.targetDepth <= 0.01;
      const atEnd = motion.depth >= 31.99 && motion.targetDepth >= 31.99;
      if ((amount < 0 && atStart) || (amount > 0 && atEnd)) return;
      event.preventDefault();
      input(amount * 0.08);
    };
    canvas.tabIndex = 0;
    canvas.setAttribute("aria-label", "Campaign gallery. Use arrow keys to explore.");
    scrollSection?.addEventListener("wheel", wheel, { passive: false });
    canvas.addEventListener("keydown", key);
    canvas.addEventListener("touchstart", start, { passive: true });
    canvas.addEventListener("touchmove", drag, { passive: false });
    return () => {
      scrollSection?.removeEventListener("wheel", wheel);
      canvas.removeEventListener("keydown", key);
      canvas.removeEventListener("touchstart", start);
      canvas.removeEventListener("touchmove", drag);
    };
  }, [gl]);

  useFrame((state, elapsed) => {
    const dt = Math.min(elapsed, 0.05);
    const motion = movement.current;
    const previousDepth = motion.depth;
    motion.depth = THREE.MathUtils.damp(motion.depth, motion.targetDepth, 5, dt);
    if (Math.abs(motion.depth - motion.targetDepth) < 0.01) {
      motion.depth = motion.targetDepth;
    }
    motion.velocity = dt > 0 ? (motion.depth - previousDepth) / dt : 0;
    meshes.current.forEach((mesh, i) => {
      if (!mesh) return;
      const progress = ((motion.depth + ((i + 0.5) * 32) / images.length) % 32) / 32;
      const angle = i * 2.618 + 0.5;
      mesh.position.set(
        Math.cos(angle) * Math.min(5.4, (3.5 * size.width) / size.height),
        Math.sin(angle) * 2.7,
        -30 + 27 * progress,
      );
      const uniforms = materials[i].uniforms;
      uniforms.time.value = state.clock.elapsedTime;
      uniforms.scrollForce.value = motion.velocity * 0.1;
      uniforms.opacity.value =
        THREE.MathUtils.smoothstep(progress, 0.42, 0.44) *
        (1 - THREE.MathUtils.smoothstep(progress, 0.56, 0.58));
      uniforms.blurAmount.value = (1 - THREE.MathUtils.smoothstep(progress, 0, 0.35)) * 4;
    });
  });

  return images.map((image, i) => (
    <mesh
      key={`${image.src}-${i}`}
      ref={(mesh) => {
        meshes.current[i] = mesh;
      }}
      scale={[(3.4 * textures[i].image.width) / textures[i].image.height, 3.4, 1]}
      material={materials[i]}
      onUpdate={() => {
        materials[i].uniforms.map.value = textures[i];
      }}
      onClick={(event) => {
        if (event.delta > 5) return;
        event.stopPropagation();
        window.open(image.href, "_blank", "noopener,noreferrer");
      }}
      onPointerOver={() => {
        materials[i].uniforms.isHovered.value = 1;
      }}
      onPointerOut={() => {
        materials[i].uniforms.isHovered.value = 0;
      }}
    >
      <planeGeometry args={[1, 1, 32, 32]} />
    </mesh>
  ));
}

export default function InfiniteGallery({ images }: { images: GalleryImage[] }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 0], fov: 55 }}
      style={{ touchAction: "auto" }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <GalleryScene images={images} />
      </Suspense>
    </Canvas>
  );
}
