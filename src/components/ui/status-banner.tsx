import { cn } from "@/lib/utils";
import { Clock, CheckCircle2, Zap, AlertCircle } from "lucide-react";

type Status = "pending" | "issued" | "live" | "error";

interface StatusBannerProps {
  status: Status;
  className?: string;
}

const statusConfig = {
  pending: {
    icon: Clock,
    label: "Pending Approval",
    bgClass: "bg-warning/10 border-warning/30",
    textClass: "text-warning",
    description: "Awaiting final approval from underwriting team",
  },
  issued: {
    icon: CheckCircle2,
    label: "Policy Issued",
    bgClass: "bg-info/10 border-info/30",
    textClass: "text-info",
    description: "Policy documents have been generated",
  },
  live: {
    icon: Zap,
    label: "Live",
    bgClass: "bg-success/10 border-success/30",
    textClass: "text-success",
    description: "Policy is active and claims processing is enabled",
  },
  error: {
    icon: AlertCircle,
    label: "Action Required",
    bgClass: "bg-destructive/10 border-destructive/30",
    textClass: "text-destructive",
    description: "There are issues that need to be resolved",
  },
};

export function StatusBanner({ status, className }: StatusBannerProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "rounded-lg border p-4 flex items-center gap-4",
        config.bgClass,
        className
      )}
    >
      <div className={cn("p-3 rounded-full bg-card")}>
        <Icon className={cn("w-6 h-6", config.textClass)} />
      </div>
      <div>
        <h3 className={cn("text-lg font-semibold", config.textClass)}>
          {config.label}
        </h3>
        <p className="text-sm text-muted-foreground">{config.description}</p>
      </div>
    </div>
  );
}
