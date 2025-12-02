import { AiOutlineHighlight } from "react-icons/ai";
import { appState } from "../AppState";
import { motion } from "framer-motion";
import { animationProps } from "./constants";

export const Intro = () => {
  const handleCustomizeClick = () => (appState.intro = false);

  return (
    <motion.section key="main" {...animationProps}>
      <div className="section--container">
        <div>
          <h1>LET'S DO IT.</h1>
        </div>
        <div className="support--content">
          <div>
            <p>
              Create your unique and exclusive shirt with our brand-new 3D
              customization tool. <strong>Unleash your imagination</strong> and
              define your own style.
            </p>
            <button
              style={{ background: "black" }}
              onClick={handleCustomizeClick}
            >
              CUSTOMIZE IT <AiOutlineHighlight size="1.3em" />
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  );
};
