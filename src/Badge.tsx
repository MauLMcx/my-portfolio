import * as THREE from 'three';
import { useEffect, useRef, useState } from 'react';
import { extend, useFrame } from '@react-three/fiber';
import {
  BallCollider,
  CuboidCollider,
  RapierRigidBody,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
} from '@react-three/rapier';
import { MeshLineGeometry, MeshLineMaterial } from 'meshline';
import { useGLTF, useTexture, Decal } from '@react-three/drei';

extend({ MeshLineGeometry, MeshLineMaterial });
useGLTF.preload(
  'https://assets.vercel.com/image/upload/contentful/image/e5382hct74si/5huRVDzcoDwnbgrKUo1Lzs/53b6dd7d6b4ffcdbd338fa60265949e1/tag.glb'
);
useTexture.preload(
  'https://assets.vercel.com/image/upload/contentful/image/e5382hct74si/SOT1hmCesOHxEYxL7vkoZ/c57b29c85912047c414311723320c16b/band.jpg'
);

// Make RigidBody physics a bit more realistic
const segmentProps = {
  type: 'dynamic',
  canSleep: true,
  colliders: false,
  angularDamping: 2,
  linearDamping: 2,
} as const;

export default function Badge({ maxSpeed = 50, minSpeed = 10 }) {
  // References for the band and the joints
  const band = useRef<THREE.Mesh<MeshLineGeometry, MeshLineMaterial>>(null);
  const fixed = useRef<RapierRigidBody>(null);
  const j1 = useRef<RapierRigidBody>(null);
  const j2 = useRef<RapierRigidBody>(null);
  const j3 = useRef<RapierRigidBody>(null);

  // Reference for the card and some vector values
  const card = useRef<RapierRigidBody>(null);
  const vec = new THREE.Vector3();
  const ang = new THREE.Vector3();
  const rot = new THREE.Vector3();
  const dir = new THREE.Vector3();
  const [dragged, drag] = useState<THREE.Vector3 | false>(false);
  const [hovered, hover] = useState(false);

  const { nodes, materials } = useGLTF(
    'https://assets.vercel.com/image/upload/contentful/image/e5382hct74si/5huRVDzcoDwnbgrKUo1Lzs/53b6dd7d6b4ffcdbd338fa60265949e1/tag.glb'
  );
  const texture = useTexture(
    'https://assets.vercel.com/image/upload/contentful/image/e5382hct74si/SOT1hmCesOHxEYxL7vkoZ/c57b29c85912047c414311723320c16b/band.jpg'
  );
  const cardTexture = useTexture('/my-card.png');
  const backTexture = useTexture('/back-card.png');

  // A Catmull-Rom curve
  const [curve] = useState(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
      ])
  );

  // Connect band joints
  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 0.5]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 0.5]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 0.5]);

  // Connect card to band
  useSphericalJoint(j3, card, [
    [0, 0, 0],
    [0, 1.74, 0],
  ]);

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = dragged ? 'grabbing' : 'grab';
      return () => void (document.body.style.cursor = 'auto');
    }
  }, [hovered, dragged]);

  useFrame((state, delta) => {
    if (
      !fixed.current ||
      !j1.current ||
      !j2.current ||
      !j3.current ||
      !band.current ||
      !card.current
    )
      return;

    // Premium floating sway effect when idle or dragged, anchored to top
    fixed.current.setNextKinematicTranslation({
      x: Math.sin(state.clock.elapsedTime * 0.5) * 0.3,
      y: 2.8 + Math.sin(state.clock.elapsedTime * 0.3) * 0.15,
      z: Math.cos(state.clock.elapsedTime * 0.4) * 0.15,
    });

    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());
      card.current.setNextKinematicTranslation({
        x: vec.x - dragged.x,
        y: vec.y - dragged.y,
        z: vec.z - dragged.z,
      });
    }

    // Fix most of the band jitter when over pulling the card (https://codesandbox.io/s/sweet-galois-3fw3wq?file=/App.js:3796-3849)
    const [j1Lerped, j2Lerped] = [j1, j2].map((ref) => {
      if (ref.current) {
        const lerped = new THREE.Vector3().copy(ref.current.translation());

        const clampedDistance = Math.max(
          0.1,
          Math.min(1, lerped.distanceTo(ref.current.translation()))
        );

        return lerped.lerp(
          ref.current.translation(),
          delta * (minSpeed + clampedDistance * (maxSpeed - minSpeed))
        );
      }
    });

    // Calculate Catmull curve for band
    curve.points[0].copy(j3.current.translation());
    curve.points[1].copy(j2Lerped ?? j2.current.translation());
    curve.points[2].copy(j1Lerped ?? j1.current.translation());
    curve.points[3].copy(fixed.current.translation());
    band.current.geometry.setPoints(curve.getPoints(32));

    // Tilt the card back towards the screen
    ang.copy(card.current.angvel());
    rot.copy(card.current.rotation());
    card.current.setAngvel(
      { x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z },
      false
    );
  });

  curve.curveType = 'chordal';

  return (
    <>
      {/* 
        ========================================================
        UBAH LOKASI BADGE DI SINI!
        position={[X, Y, Z]}
        X: Geser Kiri / Kanan (Nilai negatif = Kiri, Positif = Kanan)
        Y: Geser Atas / Bawah (Nilai negatif = Bawah, Positif = Atas)
        Z: Maju / Mundur (Tidak perlu diubah)
        Contoh jika ingin geser ke kiri: position={[-2, 3, 0]}
        ========================================================
      */}
      <group position={[0, 3, 0]}>
        {/* Band */}
        <RigidBody ref={fixed} type="kinematicPosition" position={[0, 2.8, 0]} />
        <RigidBody position={[0.5, 0, 0]} {...segmentProps} ref={j1}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1, 0, 0]} {...segmentProps} ref={j2}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1.5, 0, 0]} {...segmentProps} ref={j3}>
          <BallCollider args={[0.1]} />
        </RigidBody>

        {/* Card */}
        <RigidBody
          ref={card}
          {...segmentProps}
          type={dragged ? 'kinematicPosition' : 'dynamic'}
        >
          <CuboidCollider args={[0.96, 1.35, 0.012]} />
          <group
            scale={2.7}
            position={[0, -1.44, -0.05]}
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerUp={(e) => {
              e.target.releasePointerCapture(e.pointerId);
              drag(false);
            }}
            onPointerDown={(e) => {
              e.target.setPointerCapture(e.pointerId);
              if (card.current) {
                drag(
                  new THREE.Vector3()
                    .copy(e.point)
                    .sub(vec.copy(card.current.translation()))
                );
              }
            }}
          >
            <mesh geometry={nodes.card.geometry}>
              <meshPhysicalMaterial
                color="#ffffff"
                clearcoat={1}
                clearcoatRoughness={0.1}
                roughness={0.05}
                metalness={0.1}
                transmission={1}
                ior={1.5}
                thickness={2}
              />
              <Decal position={[0, 0.5, 0.02]} rotation={[0, 0, 0]} scale={[0.75, 1.3, 1]}>
                <meshPhysicalMaterial
                  map={cardTexture}
                  map-anisotropy={16}
                  clearcoat={1}
                  clearcoatRoughness={0.1}
                  roughness={0.15}
                  metalness={0.1}
                  transmission={0.1}
                  ior={1.5}
                  polygonOffset={true}
                  polygonOffsetFactor={-1}
                />
              </Decal>
              <Decal position={[0, 0.5, -0.02]} rotation={[0, Math.PI, 0]} scale={[0.75, 1.3, 1]}>
                <meshPhysicalMaterial
                  map={backTexture}
                  map-anisotropy={16}
                  clearcoat={1}
                  clearcoatRoughness={0.1}
                  roughness={0.15}
                  metalness={0.1}
                  transmission={0.1}
                  ior={1.5}
                  polygonOffset={true}
                  polygonOffsetFactor={-1}
                />
              </Decal>
            </mesh>
            <mesh
              // @ts-expect-error geometry/map are not declared?
              geometry={nodes.clip.geometry}
              material={materials.metal}
              material-roughness={0.3}
            />
            {/* @ts-expect-error geometry/map are not declared? */}
            <mesh geometry={nodes.clamp.geometry} material={materials.metal} />
          </group>
        </RigidBody>
      </group>
      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial
          color="black"
          depthTest={false}
          useMap={1}
          map={texture}
          repeat={new THREE.Vector2(2, 1)}
          lineWidth={0.2}
        />
      </mesh>
    </>
  );
}
