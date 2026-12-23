import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, ContactShadows, useGLTF } from "@react-three/drei";
import { KTX2Loader } from "three/examples/jsm/loaders/KTX2Loader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

function RacingWheel({ position }) {
  const wheel = useRef();
  useFrame((state, delta) => { if (wheel.current) wheel.current.rotation.x += delta * 0.22; });
  return (
    <group position={position} ref={wheel} rotation={[0, 0, Math.PI / 2]}>
      <mesh castShadow><cylinderGeometry args={[0.37, 0.37, 0.22, 32]} /><meshStandardMaterial color="#08090b" roughness={0.92} /></mesh>
      <mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.205, 0.205, 0.235, 28]} /><meshStandardMaterial color="#aeb7c2" metalness={0.9} roughness={0.24} /></mesh>
      <mesh rotation={[0, 0, Math.PI / 2]}><torusGeometry args={[0.145, 0.018, 8, 28]} /><meshStandardMaterial color="#e10600" metalness={0.55} roughness={0.3} /></mesh>
      <mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.065, 0.065, 0.245, 20]} /><meshStandardMaterial color="#242a33" metalness={0.8} /></mesh>
    </group>
  );
}

function FormulaCarModel() {
  const car = useRef();
  const pointer = useRef([0, 0]);
  const gl = useThree((state) => state.gl);
  // KTX2 textures require a transcoder and renderer capability detection
  // before GLTFLoader starts parsing the model.
  const ktx2Loader = useMemo(() => {
    const loader = new KTX2Loader();
    loader.setTranscoderPath("/basis/");
    loader.detectSupport(gl);
    return loader;
  }, [gl]);
  const { scene } = useGLTF(
    "/models/formula-car-v1-lod0.glb",
    false,
    false,
    (loader) => {
      loader.setMeshoptDecoder(MeshoptDecoder);
      loader.setKTX2Loader(ktx2Loader);
    }
  );

  // Clone the cached GLB scene so the portfolio can recolour its own materials safely.
  const redCar = useMemo(() => {
    const cloned = scene.clone(true);
    cloned.traverse((object) => {
      if (!object.isMesh || !object.material) return;
      const materials = Array.isArray(object.material)
        ? object.material
        : [object.material];

      const recoloured = materials.map((sourceMaterial) => {
        const material = sourceMaterial.clone();
        const materialName = (material.name || "").toLowerCase();

        if (
          materialName.includes("paint_primary") ||
          materialName.includes("paint_accent")
        ) {
          material.color.set("#d60916");
          material.metalness = 0.58;
          material.roughness = 0.24;
        } else if (
          materialName.includes("suit") ||
          materialName.includes("glove")
        ) {
          material.color.set("#17191d");
        } else if (materialName.includes("display")) {
          material.color.set("#e10600");
          material.emissive?.set("#5a0500");
        }

        material.needsUpdate = true;
        return material;
      });

      object.material = Array.isArray(object.material)
        ? recoloured
        : recoloured[0];
      object.castShadow = true;
      object.receiveShadow = true;
    });
    return cloned;
  }, [scene]);

  useFrame((state, delta) => {
    if (!car.current) return;
    pointer.current[0] +=
      (state.pointer.x * 0.13 - pointer.current[0]) *
      Math.min(1, delta * 2);
    pointer.current[1] +=
      (state.pointer.y * 0.045 - pointer.current[1]) *
      Math.min(1, delta * 2);
    car.current.rotation.y = -0.42 + pointer.current[0];
    car.current.rotation.x = pointer.current[1];
    car.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.018;
  });

  return (
    <>
      <Float speed={0.55} rotationIntensity={0.012} floatIntensity={0.055}>
        <group
          ref={car}
          position={[0, -0.1, 0]}
          rotation={[0, -0.42, 0]}
          scale={1.06}
        >
          <primitive object={redCar} />
        </group>
      </Float>
      <ContactShadows
        position={[0, -0.48, 0]}
        opacity={0.58}
        scale={5.8}
        blur={2.25}
        far={3.2}
      />
    </>
  );
}

export default function FormulaCarScene() {
  return (
    <div className="formula-car-canvas" aria-label="Interactive three dimensional Formula racing car">
      <Canvas camera={{ position: [3.75, 2.2, 5.45], fov: 34 }} dpr={[1, 1.25]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[4, 7, 5]} intensity={2.55} castShadow />
        <spotLight position={[0, 4.5, 3.5]} angle={0.48} penumbra={0.85} intensity={2.1} color="#fff1ee" />
        <pointLight position={[-4, 1, 2]} color="#e10600" intensity={15} distance={9} />
        <pointLight position={[3, 2, -4]} color="#8ca7ca" intensity={8} distance={8} />
        <pointLight position={[0, -0.32, 0.15]} color="#e10600" intensity={4.2} distance={3.8} decay={2} />
        <Suspense fallback={null}><FormulaCarModel /></Suspense>
      </Canvas>
      <div className="car-canvas-caption"><span>ANAS RACING / 001</span><span>INTERACTIVE 3D MODEL</span></div>
    </div>
  );
}

