import { Card } from "@/components/ui/card";
import {
  EllipsisVertical,
  Wheat,
  Volleyball,
  ShieldCheck,
  MapPin,
  BadgeCheck,
  GraduationCap,
  LucideIcon,
  Handshake,
  SquareUser,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import donationsSummary from "@/data/donationsSummary.json";

interface StatBlockProps {
  id: string;
}

// Map icon names from JSON to Lucide components
const iconMap: Record<string, LucideIcon> = {
  wheat: Wheat,
  volleyball: Volleyball,
  "shield-check": Handshake,
  "map-pin": MapPin,
  "badge-check": SquareUser,
  "graduation-cap": GraduationCap,
};

export function StatBlock({ id }: StatBlockProps) {
  const stat = donationsSummary.find((item) => item.id === id);

  if (!stat) {
    return null; // Return null if the stat is not found
  }

  const { label, value, icon, insight } = stat;

  // Get the corresponding Lucide icon component
  const IconComponent = icon ? iconMap[icon] : null;

  return (
    <Card className="p-4 flex flex-col gap-2 relative">
      <div className="flex justify-between items-start text-brand-black">
        <h3 className="text-lg font-medium">{label}</h3>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className="p-1 rounded-md hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-1"
              aria-label={`Options for ${label}`}
            >
              <EllipsisVertical
                className="w-5 h-5 text-neutral-400"
                aria-hidden="true"
              />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-[120px]">
            <DropdownMenuItem>View details</DropdownMenuItem>
            <DropdownMenuItem>Edit goal</DropdownMenuItem>
            <DropdownMenuItem>Share</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div
        className="text-5xl font-bold mt-2 mb-2"
        role="text"
        aria-label={`${value} ${label}`}
      >
        {value}
      </div>
      <div className="flex">
        {IconComponent && (
          <div className="flex-grow mr-4 pt-0.5" aria-hidden="true">
            <IconComponent className="w-4 h-4" />
          </div>
        )}

        {insight && <p className="text-sm leading-[18px]">{insight}</p>}
      </div>
    </Card>
  );
}
