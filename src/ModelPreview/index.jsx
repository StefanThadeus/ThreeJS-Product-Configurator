import { Canvas } from "@react-three/fiber";
import { OrbitControls, Center, Environment } from "@react-three/drei";
import { Shirt } from "./Shirt";
import { Backdrop } from "./Backdrop";
import { CameraRig } from "./CameraRig";

const CAMERA_POSITION = [0, 0, 2.5];
const FIELD_OF_VIEW = 25;
const ENABLE_ORBIT_CONTROLS = false;

export const ModelPreview = () => (
  <Canvas
    shadows
    dpr={1.5}
    eventSource={document.getElementById("root")}
    eventPrefix="client"
    camera={{ position: CAMERA_POSITION, fov: FIELD_OF_VIEW }}
    gl={{ preserveDrawingBuffer: true }}
  >
    <ambientLight intensity={1} />

    <Environment preset="city" />

    <CameraRig>
      <Center>
        <Shirt />
        <Backdrop />
      </Center>
    </CameraRig>

    {ENABLE_ORBIT_CONTROLS && <OrbitControls />}
  </Canvas>
);
