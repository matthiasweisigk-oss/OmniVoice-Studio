import type { CSSProperties } from "react";
import type { GateDef } from "./gates";

export function materialStyle(gate: GateDef): CSSProperties {
  const { id, swatch, swatchDark } = gate;
  switch (id) {
    case "a":
      // horizontal steel lamellae — hard, specular
      return {
        backgroundColor: swatchDark,
        backgroundImage: `repeating-linear-gradient(180deg, ${swatch}dd 0px, ${swatch}dd 3px, ${swatchDark} 3px, ${swatchDark} 10px)`,
      };
    case "b":
      // faceted burnished metal — hard, angular
      return {
        backgroundColor: swatchDark,
        backgroundImage: `linear-gradient(135deg, ${swatch}99 0%, transparent 45%), linear-gradient(45deg, ${swatch}66 0%, transparent 50%), linear-gradient(200deg, ${swatchDark} 0%, ${swatch}55 100%)`,
      };
    case "c":
      // oiled oak — soft, tactile grain
      return {
        backgroundColor: swatchDark,
        backgroundImage: `repeating-linear-gradient(90deg, ${swatch}55 0px, ${swatch}55 2px, transparent 2px, transparent 14px), linear-gradient(160deg, ${swatch} 0%, ${swatchDark} 100%)`,
      };
    case "d":
      // hand-hammered bronze — soft, irregular dappling
      return {
        backgroundColor: swatchDark,
        backgroundImage: [
          `radial-gradient(circle at 20% 30%, ${swatch}77 0%, transparent 22%)`,
          `radial-gradient(circle at 65% 20%, ${swatch}66 0%, transparent 18%)`,
          `radial-gradient(circle at 40% 60%, ${swatch}55 0%, transparent 20%)`,
          `radial-gradient(circle at 80% 70%, ${swatch}66 0%, transparent 16%)`,
          `radial-gradient(circle at 15% 85%, ${swatch}55 0%, transparent 18%)`,
          `linear-gradient(170deg, ${swatch} 0%, ${swatchDark} 100%)`,
        ].join(", "),
      };
    default:
      return {};
  }
}
