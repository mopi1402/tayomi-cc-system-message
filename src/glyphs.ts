// The frame a notice is drawn in. Exported because whatever draws a frame beside a notice, or turns one into strokes,
// must agree on every corner.

/** A frame's side. */
export const FRAME_V = "│";
/** A frame's top and bottom, and every rule. */
export const FRAME_H = "─";
export const FRAME_TL = "╭";
export const FRAME_TR = "╮";
export const FRAME_BL = "╰";
export const FRAME_BR = "╯";
/** Where an inner rule meets a frame's sides. */
export const FRAME_TEE_L = "├";
export const FRAME_TEE_R = "┤";
