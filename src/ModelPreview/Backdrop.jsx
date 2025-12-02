import { useRef } from "react";
import { AccumulativeShadows, RandomizedLight } from "@react-three/drei";
import { useSnapshot } from "valtio";
import { appState } from "../AppState";
import { useFrame } from "@react-three/fiber";
import { easing } from "maath";

export const Backdrop = () => {
  const shadowRef = useRef();
  const snap = useSnapshot(appState);

  useFrame((_state, delta) =>
    easing.dampC(
      shadowRef.current.getMesh().material.color,
      snap.selectedColor,
      0.25,
      delta
    )
  );

  return (
    <AccumulativeShadows
      ref={shadowRef}
      temporal
      resolution={2048}
      frames={100}
      alphaTest={0.85}
      scale={10}
      rotation={[Math.PI / 2, 0, 0]}
      position={[0, 0, -0.145]}
    >
      <RandomizedLight
        amount={4}
        radius={9}
        intensity={2}
        ambient={0.25}
        position={[5, 5, -10]}
      />
      <RandomizedLight
        amount={4}
        radius={5}
        intensity={1.55}
        ambient={0.55}
        position={[-5, 5, -9]}
      />
    </AccumulativeShadows>
  );
};
