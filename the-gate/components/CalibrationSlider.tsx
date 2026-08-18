"use client";

import { Slider } from "@/components/ui/slider";
import { SCALE_MIN, SCALE_MAX } from "@/lib/calibration";

interface CalibrationSliderProps {
  prompt: string;
  leftLabel: string;
  rightLabel: string;
  value: number;
  onChange: (value: number) => void;
}

export function CalibrationSlider({ prompt, leftLabel, rightLabel, value, onChange }: CalibrationSliderProps) {
  return (
    <div className="w-full max-w-xl">
      <p className="text-center text-lg leading-relaxed text-paper md:text-xl">{prompt}</p>
      <div className="mt-12">
        <Slider
          min={SCALE_MIN}
          max={SCALE_MAX}
          step={1}
          value={[value]}
          onValueChange={([v]) => onChange(v)}
        />
        <div className="mt-4 flex justify-between font-mono text-[11px] uppercase tracking-widest2 text-paper/50">
          <span className="max-w-[45%] text-left">{leftLabel}</span>
          <span className="max-w-[45%] text-right">{rightLabel}</span>
        </div>
      </div>
    </div>
  );
}
