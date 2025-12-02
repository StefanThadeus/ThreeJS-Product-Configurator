import { useGLTF, useTexture, Decal } from "@react-three/drei";
import { useSnapshot } from "valtio";
import { appState } from "../AppState";
import { useFrame } from "@react-three/fiber";
import { easing } from "maath";
import { DECALS } from "../constants";

export const Shirt = (props) => {
  const { nodes, materials } = useGLTF(
    import.meta.env.BASE_URL + "shirt_baked_collapsed.glb"
  );
  const snap = useSnapshot(appState);

  const texture = useTexture(`${snap.selectedDecal}.png`);

  useFrame((_state, delta) =>
    easing.dampC(materials.lambert1.color, snap.selectedColor, 0.25, delta)
  );

  return (
    <mesh
      castShadow
      receiveShadow
      geometry={nodes.T_Shirt_male.geometry}
      material={materials.lambert1}
      {...props}
      dispose={null}
    >
      <Decal
        position={[0, 0.04, 0.15]}
        rotation={[0, 0, 0]}
        scale={0.15}
        opacity={0.7}
        map={texture}
      />
    </mesh>
  );
};

useGLTF.preload(`${import.meta.env.BASE_URL}/shirt_baked_collapsed.glb`);
DECALS.forEach((decal) => useTexture.preload(`${decal}.png`));
