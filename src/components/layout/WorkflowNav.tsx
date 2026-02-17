import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Building2, Shield, FileCheck } from "lucide-react";

const navItems = [
  {
    path: "/",
    label: "Policy Setup",
    icon: Building2,
    step: 1,
  },
  {
    path: "/risk-review",
    label: "Risk Review",
    icon: Shield,
    step: 2,
  },
  {
    path: "/policy-issuance",
    label: "Issuance",
    icon: FileCheck,
    step: 3,
  },
];

export function WorkflowNav() {
  const location = useLocation();

  const getCurrentStep = () => {
    const current = navItems.find((item) => item.path === location.pathname);
    return current?.step || 1;
  };

  const currentStep = getCurrentStep();

  return (
    <nav className="bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Building2 className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground">InsureCorp</span>
          </div>

          <div className="flex items-center">
            {navItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              const isComplete = currentStep > item.step;
              const isAccessible = currentStep >= item.step;

              return (
                <div key={item.path} className="flex items-center">
                  {index > 0 && (
                    <div
                      className={cn(
                        "w-12 h-0.5 mx-1",
                        isComplete ? "bg-success" : "bg-border"
                      )}
                    />
                  )}
                  <Link
                    to={isAccessible ? item.path : "#"}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200",
                      isActive && "bg-accent text-accent-foreground",
                      !isActive && isAccessible && "text-foreground hover:bg-muted",
                      !isAccessible && "text-muted-foreground cursor-not-allowed opacity-50"
                    )}
                    onClick={(e) => !isAccessible && e.preventDefault()}
                  >
                    <div
                      className={cn(
                        "w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium",
                        isComplete && "bg-success text-success-foreground",
                        isActive && !isComplete && "bg-accent text-accent-foreground",
                        !isActive && !isComplete && "bg-muted text-muted-foreground"
                      )}
                    >
                      {isComplete ? "✓" : item.step}
                    </div>
                    <span className="text-sm font-medium hidden md:inline">{item.label}</span>
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="w-24" />
        </div>
      </div>
    </nav>
  );
}
