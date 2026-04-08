"use client";

import { useEffect, useId, useMemo } from "react";

import { initFluid } from "@/lib/smokey-cursor/init-fluid";
import type { ISmokeyFluidConfig } from "@/lib/smokey-cursor/types";

const baseConfig: Omit<ISmokeyFluidConfig, "id"> = {
  simResolution: 128,
  dyeResolution: 1440,
  captureResolution: 512,
  densityDissipation: 3.5,
  velocityDissipation: 2,
  pressure: 0.1,
  pressureIteration: 20,
  curl: 10,
  splatRadius: 0.5,
  splatForce: 6000,
  shading: true,
  colorUpdateSpeed: 10,
  paused: false,
  backColor: { r: 0, g: 0, b: 0 },
  transparent: true,
};

export type SmokeyCursorProps = Partial<Omit<ISmokeyFluidConfig, "id">> & {
  className?: string;
  disabled?: boolean;
};

export default function SmokeyCursor({
  className = "",
  disabled = false,
  ...overrides
}: SmokeyCursorProps) {
  const reactId = useId();
  const canvasId = `smokey-fluid-${reactId.replace(/:/g, "")}`;

  const overridesKey = JSON.stringify(overrides);
  const fluidConfig = useMemo(
    () => ({ ...baseConfig, ...overrides }),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- serialized overrides
    [overridesKey],
  );

  useEffect(() => {
    if (disabled) return;
    const handle = initFluid({
      ...fluidConfig,
      id: canvasId,
      injectCanvasStyle: false,
    });
    return () => handle?.dispose();
  }, [canvasId, disabled, fluidConfig]);

  if (disabled) return null;

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-20 h-dvh w-full mix-blend-plus-lighter ${className}`.trim()}
      aria-hidden
      style={{ opacity: 0.22 }}
    >
      <canvas
        id={canvasId}
        className="block h-full min-h-dvh w-full min-w-full"
      />
    </div>
  );
}
