// components/Icon.tsx
import { LucideIcon } from "lucide-react";
import React from "react";

type IconProps = {
  name: string | LucideIcon; // name of the icon file without extension
  alt?: string;
  className?: string;
};

const svgComponentCache: Record<
  string,
  React.ComponentType<React.SVGProps<SVGSVGElement>>
> = {};

export const Icon = ({ name, alt = "", className = "" }: IconProps) => {
  const src = `/icons/${name}.svg`;

  if (typeof name === "string") {
    return <img src={src} alt={alt} className={className} loading="lazy" />;
  } else {
    const LucideIcon = name;
    return <LucideIcon className={className} aria-label={alt} />;
  }
};
