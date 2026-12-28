/** The strip starts at the back. Moving the slider right turns the face to the viewer's right. */
export const step = 15;
export const frames = 360 / step;
export const startAngle = -30;

export function turn(angle: number) {
  const frame = ((180 - angle) % 360) / step;
  return {
    position: `${frame / (frames - 1) * 100}% center`,
    label: angle === 0 ? "Facing you" : `${Math.abs(angle)} degrees ${angle < 0 ? "left" : "right"}`,
  };
}
