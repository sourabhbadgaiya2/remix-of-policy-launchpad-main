import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface Step {
  id: number;
  label: string;
  description?: string;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
  orientation?: "horizontal" | "vertical";
}

export function Stepper({ steps, currentStep, orientation = "vertical" }: StepperProps) {
  return (
    <div className={cn(
      "flex",
      orientation === "vertical" ? "flex-col space-y-2" : "flex-row space-x-4"
    )}>
      {steps.map((step, index) => {
        const isComplete = currentStep > step.id;
        const isActive = currentStep === step.id;
        const isPending = currentStep < step.id;

        return (
          <div
            key={step.id}
            className={cn(
              "flex items-start gap-3",
              orientation === "vertical" && "relative"
            )}
          >
            {/* Connector Line */}
            {orientation === "vertical" && index < steps.length - 1 && (
              <div
                className={cn(
                  "absolute left-4 top-10 w-0.5 h-[calc(100%+0.5rem)]",
                  isComplete ? "bg-stepper-complete" : "bg-stepper-pending"
                )}
              />
            )}

            {/* Step Circle */}
            <div
              className={cn(
                "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-200",
                isComplete && "bg-stepper-complete text-success-foreground",
                isActive && "bg-stepper-active text-accent-foreground ring-4 ring-accent/20",
                isPending && "bg-stepper-pending text-muted-foreground"
              )}
            >
              {isComplete ? (
                <Check className="w-4 h-4" />
              ) : (
                step.id
              )}
            </div>

            {/* Step Content */}
            <div className="flex-1 pt-1 pb-6">
              <p
                className={cn(
                  "text-sm font-medium",
                  isActive && "text-foreground",
                  isComplete && "text-foreground",
                  isPending && "text-muted-foreground"
                )}
              >
                {step.label}
              </p>
              {step.description && (
                <p className="text-xs text-muted-foreground mt-0.5">
                  {step.description}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
