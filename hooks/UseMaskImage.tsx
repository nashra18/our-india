import { MotionValue, useTransform } from "motion/react";

export default function useMaskImage(
  progress: MotionValue<number>,
  isMobile: boolean | null,
) {
  return useTransform(progress, [0, 1], [
    isMobile
      ? "linear-gradient(to top, black 0%, black 100%)"
      : "linear-gradient(to top, black 0%, black 100%)",
    "linear-gradient(to top, black 0%, transparent 100%)",
  ]);
}