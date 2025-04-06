"use client";

import { Button } from "@/components/ui/button";
import { Icon } from "./Icon";
import {
  Wheat,
  Volleyball,
  ShieldCheck,
  MapPin,
  BadgeCheck,
  GraduationCap,
  LucideIcon,
} from "lucide-react";
import suggestions from "@/data/suggestions.json";

interface SuggestionsCardProps {
  id: string;
}

// Map icon names from JSON to Lucide components
const iconMap: Record<string, LucideIcon> = {
  wheat: Wheat,
  volleyball: Volleyball,
  "map-pin": MapPin,
  "graduation-cap": GraduationCap,
};

export function SuggestionsCard({ id }: SuggestionsCardProps) {
  const suggestion = suggestions.find((item) => item.id === id);

  if (!suggestion) {
    return null;
  }

  const { title, description, cta, icon } = suggestion;
  const iconComponent = icon && iconMap[icon] ? iconMap[icon] : "";
  const headingId = `suggestion-title-${id}`;

  return (
    <article className="p-4 flex" aria-labelledby={headingId}>
      <div className="flex mr-4 pt-0.5">
        {icon && (
          <Icon
            name={iconComponent}
            alt=""
            className="w-5 h-5"
            aria-hidden="true"
          />
        )}
      </div>
      <div className="flex-row">
        <h3 className="text-base font-semibold text-brand-black">{title}</h3>
        <p className="text-base text-brand-black mb-4">{description}</p>
        <div className="mt-6">
          <Button variant="secondary" aria-label={`${cta}: ${title}`}>
            {cta}
          </Button>
        </div>
      </div>
    </article>
  );
}
