import { cn } from "@/lib/utils";
import { Shield, AlertTriangle, AlertOctagon } from "lucide-react";

type RiskLevel = "low" | "medium" | "high";

interface RiskScoreCardProps {
  level: RiskLevel;
  score?: number;
  className?: string;
}

const riskConfig = {
  low: {
    icon: Shield,
    label: "Low Risk",
    bgClass: "bg-success/10",
    textClass: "text-success",
    borderClass: "border-success/30",
    description: "Favorable risk profile",
  },
  medium: {
    icon: AlertTriangle,
    label: "Medium Risk",
    bgClass: "bg-warning/10",
    textClass: "text-warning",
    borderClass: "border-warning/30",
    description: "Standard underwriting required",
  },
  high: {
    icon: AlertOctagon,
    label: "High Risk",
    bgClass: "bg-destructive/10",
    textClass: "text-destructive",
    borderClass: "border-destructive/30",
    description: "Enhanced review required",
  },
};

export function RiskScoreCard({ level, score, className }: RiskScoreCardProps) {
  const config = riskConfig[level];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "rounded-lg border p-4",
        config.bgClass,
        config.borderClass,
        className
      )}
    >
      <div className="flex items-center gap-3">
        <div className={cn("p-2 rounded-full", config.bgClass)}>
          <Icon className={cn("w-5 h-5", config.textClass)} />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className={cn("font-semibold", config.textClass)}>
              {config.label}
            </h3>
            {score !== undefined && (
              <span className={cn("text-2xl font-bold", config.textClass)}>
                {score}
              </span>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{config.description}</p>
        </div>
      </div>
    </div>
  );
}
