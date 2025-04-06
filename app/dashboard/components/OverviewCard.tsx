import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import {
  ChevronRight,
  GraduationCap,
  Handshake,
  LifeBuoy,
  Megaphone,
  School,
  Wheat,
} from "lucide-react";
import { cn } from "@/lib/utils";
import dashboardOverview from "@/data/dashboardOverview.json";

interface OverviewCardProps {
  id: string;
}

// Map icon names from JSON to Lucide components
const iconMap: Record<string, React.ReactNode> = {
  "donation-box": <Wheat className="w-6 h-6" aria-hidden="true" />,
  megaphone: <Handshake className="w-6 h-6" aria-hidden="true" />,
  school: <GraduationCap className="w-6 h-6" aria-hidden="true" />,
};

export function OverviewCard({ id }: OverviewCardProps) {
  const data = dashboardOverview.find((item) => item.id === id);

  if (!data) {
    return null;
  }

  const { title, summary, reminder, cta, icon, goal, current } = data;
  const IconComponent = icon ? iconMap[icon] : null;

  // Calculate progress percentage if goal exists
  const progressPercentage =
    goal && current ? Math.round((current / goal) * 100) : null;

  const progressId = `progress-${id}`;

  return (
    <section className="p-4 flex" aria-labelledby={`overview-title-${id}`}>
      <div className="flex mr-4 pt-0.5" aria-hidden="true">
        {IconComponent}
      </div>

      <div className="flex-row">
        <h2 className="text-base font-semibold text-brand-black">{title}</h2>
        <p className="text-base text-brand-black">
          {summary} {reminder}
        </p>
        {progressPercentage !== null && (
          <div className="mb-6 mt-4" role="group" aria-labelledby={progressId}>
            <div className="flex justify-between mb-1">
              <span className="text-sm text-neutral-600">
                {current} of {goal}
              </span>
              <span className="text-sm font-medium">{progressPercentage}%</span>
            </div>
            <Progress
              value={progressPercentage}
              className="h-2"
              aria-labelledby={progressId}
              aria-valuenow={progressPercentage}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
        )}
        <div className="mt-6">
          <Button
            variant="secondary"
            className="justify-between"
            aria-label={cta.label}
          >
            {cta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
