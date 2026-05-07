import { cn } from "@/lib/utils";
import { useState } from "react";

type Props = {
  className?: string;
  alt?: string;
  height?: number;
  width?: number;
  fit?: "contain" | "cover";
};

export function BrandLogo({
  className,
  alt = "MAW Vriddhi",
  height = 28,
  width,
  fit = "contain",
}: Props) {
  const [broken, setBroken] = useState(false);

  if (broken) {
    return (
      <div className={cn("font-semibold tracking-tight text-[13px] text-foreground", className)}>
        MAW Vriddhi
      </div>
    );
  }

  return (
    <img
      src="/maw-vriddhi-logo.png"
      alt={alt}
      height={height}
      style={{ height, width: width ?? "auto" }}
      className={cn("block select-none", fit === "cover" ? "object-cover" : "object-contain", className)}
      decoding="async"
      loading="eager"
      onError={() => setBroken(true)}
    />
  );
}

