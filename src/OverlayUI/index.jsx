import { Header } from "./Header";
import { Intro } from "./Intro";
import { Customizer } from "./Customizer";
import { useSnapshot } from "valtio";
import { appState } from "../AppState";
import { AnimatePresence } from "framer-motion";

export const OverlayUI = () => {
  const snap = useSnapshot(appState);

  return (
    <div className="container">
      <Header />

      <div style={{ position: "relative", width: "100%", height: "100%" }}>
        <AnimatePresence mode="wait">
          {snap.intro ? <Intro key="intro" /> : <Customizer key="customizer" />}
        </AnimatePresence>
      </div>
    </div>
  );
};
