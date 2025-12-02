import { useSnapshot } from "valtio";
import { appState, setSelectedColor, setSelectedDecal } from "../AppState";
import { AiFillCamera, AiOutlineArrowLeft } from "react-icons/ai";
import { motion } from "framer-motion";
import { COLORS, DECALS } from "../constants";
import { animationProps } from "./constants";

export const Customizer = () => {
  const snap = useSnapshot(appState);

  const handleGoBackClick = () => (appState.intro = true);

  const handleColorOptionClick = (color) => setSelectedColor(color);

  const handleDecalOptionClick = (decal) => setSelectedDecal(decal);

  const handleDownloadClick = () => {
    const link = document.createElement("a");
    link.setAttribute("download", "canvas.png");
    link.setAttribute(
      "href",
      document
        .querySelector("canvas")
        .toDataURL("image/png")
        .replace("image/png", "image/octet-stream")
    );
    link.click();
  };

  return (
    <motion.section key="custom" {...animationProps}>
      <div className="customizer">
        <div className="color-options">
          {COLORS.map((color) => (
            <div
              key={color}
              className="circle"
              style={{ background: color }}
              onClick={() => handleColorOptionClick(color)}
            />
          ))}
        </div>
        <div className="decals">
          <div className="decals--container">
            {DECALS.map((decal) => (
              <div
                key={decal}
                className="decal"
                onClick={() => handleDecalOptionClick(decal)}
              >
                <img src={decal + "_thumb.png"} alt="brand" />
              </div>
            ))}
          </div>
        </div>
        <button
          className="share"
          style={{ background: snap.selectedColor }}
          onClick={handleDownloadClick}
        >
          DOWNLOAD
          <AiFillCamera size="1.3em" />
        </button>
        <button
          className="exit"
          style={{ background: snap.selectedColor }}
          onClick={handleGoBackClick}
        >
          GO BACK
          <AiOutlineArrowLeft size="1.3em" />
        </button>
      </div>
    </motion.section>
  );
};
