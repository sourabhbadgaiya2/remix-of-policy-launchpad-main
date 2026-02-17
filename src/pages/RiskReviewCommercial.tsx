import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "@/components/layout/PageHeader";
import { RiskScoreCard } from "@/components/ui/risk-score-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  AlertTriangle, 
  MessageSquare, 
  Send, 
  Check, 
  X, 
  RefreshCcw,
  Building2,
  Shield,
  User
} from "lucide-react";
import { cn } from "@/lib/utils";

const riskFactors = [
  { label: "Age Band 45+", type: "warning" },
  { label: "High-risk Industry", type: "warning" },
  { label: "Metro Location", type: "info" },
  { label: "Previous Claims", type: "warning" },
];

const pricingItems = [
  { id: 1, coverage: "In-Patient Hospitalization", premium: 850000, notes: "" },
  { id: 2, coverage: "Day Care Procedures", premium: 125000, notes: "" },
  { id: 3, coverage: "Pre/Post Hospitalization", premium: 95000, notes: "" },
  { id: 4, coverage: "Maternity Cover", premium: 180000, notes: "Optional" },
  { id: 5, coverage: "Critical Illness Rider", premium: 200000, notes: "Recommended" },
];

const negotiationLog = [
  {
    id: 1,
    role: "insurer",
    name: "Rahul Sharma",
    message: "Initial quote prepared based on census data. Premium reflects 15% loading for industry risk.",
    timestamp: "Jan 8, 2025 10:30 AM",
    status: "proposed",
  },
  {
    id: 2,
    role: "broker",
    name: "Priya Mehta",
    message: "Client requests 10% discount on base premium. They have a good claims history.",
    timestamp: "Jan 8, 2025 2:15 PM",
    status: "revised",
  },
  {
    id: 3,
    role: "insurer",
    name: "Rahul Sharma",
    message: "We can offer 7% discount with 2-year commitment. Final offer attached.",
    timestamp: "Jan 9, 2025 9:45 AM",
    status: "proposed",
  },
];

const roleIcons = {
  insurer: Shield,
  broker: User,
  corporate: Building2,
};

const roleColors = {
  insurer: "bg-accent",
  broker: "bg-info",
  corporate: "bg-primary",
};

export default function RiskReviewCommercial() {
  const navigate = useNavigate();
  const [includeRiders, setIncludeRiders] = useState(true);
  const [pricing, setPricing] = useState(pricingItems);
  const [newMessage, setNewMessage] = useState("");
  const [showClarification, setShowClarification] = useState(true);

  const updatePremium = (id: number, value: string) => {
    setPricing((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, premium: parseInt(value) || 0 } : item
      )
    );
  };

  const totalPremium = pricing.reduce((acc, item) => {
    if (item.coverage.includes("Rider") && !includeRiders) return acc;
    return acc + item.premium;
  }, 0);

  const handleApprove = () => {
    navigate("/policy-issuance");
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <PageHeader
          title="Risk Review & Commercial Finalization"
          description="Review underwriting assessment and finalize pricing"
        />

        {/* Clarification Banner */}
        {showClarification && (
          <div className="mt-6 flex items-center gap-4 p-4 bg-warning/10 border border-warning/30 rounded-lg animate-fade-in">
            <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">
                Clarification Required
              </p>
              <p className="text-sm text-muted-foreground">
                High risk profile detected. Additional documentation may be required.
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowClarification(false)}
            >
              Dismiss
            </Button>
          </div>
        )}

        <div className="mt-8 grid grid-cols-2 gap-8">
          {/* Left Column - Risk & Underwriting */}
          <div className="space-y-6">
            <section className="enterprise-card p-6 animate-fade-in">
              <h2 className="section-title">Risk Assessment</h2>
              <RiskScoreCard level="medium" score={68} className="mb-6" />

              <div className="space-y-4">
                <h3 className="text-sm font-medium text-muted-foreground">
                  Risk Factors
                </h3>
                <div className="flex flex-wrap gap-2">
                  {riskFactors.map((factor, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className={cn(
                        factor.type === "warning"
                          ? "border-warning text-warning"
                          : "border-info text-info"
                      )}
                    >
                      {factor.label}
                    </Badge>
                  ))}
                </div>
              </div>
            </section>

            <section className="enterprise-card p-6 animate-fade-in">
              <h2 className="section-title">Underwriter Notes</h2>
              <Textarea
                placeholder="Add underwriting comments and observations..."
                className="min-h-[150px] resize-none"
                defaultValue="Census analysis shows 23% of employees in 45+ age band. Industry (Manufacturing) typically has higher claim ratios. Recommend enhanced wellness programs as part of policy terms. Previous insurer's claims data reviewed - NCB applicable."
              />
              <div className="flex justify-end mt-4">
                <Button variant="outline" size="sm">
                  Save Notes
                </Button>
              </div>
            </section>
          </div>

          {/* Right Column - Commercials */}
          <div className="space-y-6">
            <section className="enterprise-card p-6 animate-fade-in">
              <div className="flex items-center justify-between mb-4">
                <h2 className="section-title mb-0">Pricing Breakdown</h2>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Include Riders</span>
                  <Switch checked={includeRiders} onCheckedChange={setIncludeRiders} />
                </div>
              </div>

              <div className="overflow-hidden rounded-lg border border-border">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                        Coverage Item
                      </th>
                      <th className="px-4 py-3 text-right text-sm font-medium text-muted-foreground w-36">
                        Premium (₹)
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground w-32">
                        Notes
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {pricing.map((item) => {
                      const isRider = item.coverage.includes("Rider");
                      if (isRider && !includeRiders) return null;

                      return (
                        <tr key={item.id} className="group">
                          <td className="px-4 py-3 text-sm">{item.coverage}</td>
                          <td className="px-4 py-3">
                            <Input
                              type="number"
                              value={item.premium}
                              onChange={(e) => updatePremium(item.id, e.target.value)}
                              className="h-8 text-right text-sm"
                            />
                          </td>
                          <td className="px-4 py-3">
                            {item.notes && (
                              <Badge variant="secondary" className="text-xs">
                                {item.notes}
                              </Badge>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                    <tr className="bg-muted/30">
                      <td className="px-4 py-4 text-sm font-semibold">Total Premium</td>
                      <td className="px-4 py-4 text-right text-lg font-bold text-accent">
                        ₹{totalPremium.toLocaleString()}
                      </td>
                      <td></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="enterprise-card p-6 animate-fade-in">
              <h2 className="section-title">Negotiation Log</h2>
              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
                {negotiationLog.map((log) => {
                  const RoleIcon = roleIcons[log.role as keyof typeof roleIcons];
                  const roleColor = roleColors[log.role as keyof typeof roleColors];

                  return (
                    <div key={log.id} className="flex gap-3 animate-slide-up">
                      <Avatar className="w-8 h-8 flex-shrink-0">
                        <AvatarFallback className={cn(roleColor, "text-white")}>
                          <RoleIcon className="w-4 h-4" />
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{log.name}</span>
                          <Badge
                            variant="outline"
                            className={cn(
                              "text-xs capitalize",
                              log.status === "accepted" && "border-success text-success",
                              log.status === "revised" && "border-warning text-warning",
                              log.status === "proposed" && "border-info text-info"
                            )}
                          >
                            {log.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{log.message}</p>
                        <p className="text-xs text-muted-foreground">{log.timestamp}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex gap-2">
                  <Input
                    placeholder="Add a comment..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="flex-1"
                  />
                  <Button size="icon" className="bg-accent hover:bg-accent/90">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Sticky Approval Bar */}
        <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-lg z-50">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Final Premium</p>
              <p className="text-2xl font-bold text-foreground">
                ₹{totalPremium.toLocaleString()}
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="gap-2">
                <RefreshCcw className="w-4 h-4" />
                Request Changes
              </Button>
              <Button variant="destructive" className="gap-2">
                <X className="w-4 h-4" />
                Reject
              </Button>
              <Button
                className="gap-2 bg-success hover:bg-success/90 text-success-foreground"
                onClick={handleApprove}
              >
                <Check className="w-4 h-4" />
                Approve Commercials
              </Button>
            </div>
          </div>
        </div>

        {/* Spacer for sticky bar */}
        <div className="h-24" />
      </div>
    </div>
  );
}
