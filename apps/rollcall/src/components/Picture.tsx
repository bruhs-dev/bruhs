import { useLayoutEffect, useRef } from "react";
import { paint, type Inks, locationName } from "../world/hotel.ts";
import { ALL } from "../game/schedule.ts";

interface Props {
  inks: Inks;
  day: number;
  moment: number;
  mask: number;
  marked?: number;
  label?: string;
}
export function Picture({ inks, day, moment, mask, marked = 0, label }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    if (ref.current) paint(ref.current, inks, day, moment, mask, marked);
  }, [inks, day, moment, mask, marked]);
  return (
    <canvas
      ref={ref}
      width={192}
      height={136}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={!label}
    />
  );
}

// The souvenir omits the three timestamps and the individual exposures.
export function download(inks: Inks, day: number) {
  const source = document.createElement("canvas");
  source.width = 192;
  source.height = 136;
  paint(source, inks, day, 0, ALL);
  const card = document.createElement("canvas");
  card.width = 1040;
  card.height = 820;
  const ctx = card.getContext("2d")!;
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = inks["rambutan-50"]!;
  ctx.fillRect(0, 0, 1040, 820);
  ctx.drawImage(source, 40, 40, 960, 680);
  ctx.fillStyle = inks["bruh-eye"]!;
  ctx.font = '700 44px "Roll Pixel",monospace';
  ctx.fillText("Roll Call #" + day, 40, 782);
  ctx.textAlign = "right";
  ctx.fillText(locationName(day), 1000, 782);
  const link = document.createElement("a");
  link.href = card.toDataURL("image/png");
  link.download = "roll-call-" + day + ".png";
  link.click();
}
