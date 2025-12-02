import { proxy } from "valtio";
import { COLORS, DECALS } from "../constants";

const appState = proxy({
  intro: true,
  selectedColor: COLORS[1],
  selectedDecal: DECALS[2],
});

const setSelectedColor = (color) => (appState.selectedColor = color);

const setSelectedDecal = (decal) => (appState.selectedDecal = decal);

export { appState, setSelectedColor, setSelectedDecal };
