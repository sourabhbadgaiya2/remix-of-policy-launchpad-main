import { useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { StatusBanner } from "@/components/ui/status-banner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  FileText, 
  Download, 
  Share2, 
  CheckCircle2, 
  Clock, 
  Zap,
  Users,
  BarChart3,
  Headphones,
  Rocket
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const documents = [
  {
    id: 1,
    name: "Master Policy Document",
    type: "PDF",
    size: "2.4 MB",
    status: "ready",
  },
  {
    id: 2,
    name: "Coverage Schedule",
    type: "PDF",
    size: "856 KB",
    status: "ready",
  },
  {
    id: 3,
    name: "Endorsements",
    type: "PDF",
    size: "124 KB",
    status: "pending",
  },
];

const checklistItems = [
  { id: 1, label: "TPA Assigned", icon: Users, complete: true },
  { id: 2, label: "Claims Module Enabled", icon: Headphones, complete: true },
  { id: 3, label: "Reporting Activated", icon: BarChart3, complete: false },
  { id: 4, label: "SLA Start Date Set", icon: Clock, complete: false },
];

export default function PolicyIssuance() {
  const [status, setStatus] = useState<"pending" | "issued" | "live">("issued");
  const [selfService, setSelfService] = useState(true);
  const [adminEmails, setAdminEmails] = useState([""]);

  const handleGoLive = () => {
    setStatus("live");
    toast.success("Policy Activated", {
      description: "Corporate has been notified. Claims & servicing workflows are now enabled.",
    });
  };

  const addAdminEmail = () => {
    setAdminEmails([...adminEmails, ""]);
  };

  const updateAdminEmail = (index: number, value: string) => {
    const updated = [...adminEmails];
    updated[index] = value;
    setAdminEmails(updated);
  };

  return (
    <div className="min-h-screen bg-background pb-8">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <PageHeader
          title="Policy Issuance & Go-Live"
          description="Complete activation and enable employer access"
        />

        <div className="mt-8 space-y-6">
          {/* Section 1: Policy Issuance Status */}
          <section className="enterprise-card p-6 animate-fade-in">
            <h2 className="section-title">Policy Issuance Status</h2>
            <StatusBanner status={status} className="mb-6" />

            <div className="grid grid-cols-3 gap-6 mt-6">
              <div className="p-4 bg-muted/30 rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Policy Number</p>
                <p className="text-lg font-mono font-semibold">GRP-2025-001847</p>
              </div>
              <div className="p-4 bg-muted/30 rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Issue Date</p>
                <p className="text-lg font-semibold">January 9, 2025</p>
              </div>
              <div className="p-4 bg-muted/30 rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Policy Term</p>
                <p className="text-lg font-semibold">Jan 15, 2025 - Jan 14, 2026</p>
              </div>
            </div>
          </section>

          <div className="grid grid-cols-2 gap-6">
            {/* Section 2: Document Center */}
            <section className="enterprise-card p-6 animate-fade-in">
              <h2 className="section-title">Document Center</h2>
              <div className="space-y-3">
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-accent" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {doc.type} • {doc.size}
                      </p>
                    </div>
                    {doc.status === "ready" ? (
                      <div className="flex gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Share2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ) : (
                      <Badge variant="secondary" className="text-xs">
                        <Clock className="w-3 h-3 mr-1" />
                        Generating
                      </Badge>
                    )}
                  </div>
                ))}
              </div>

              <Button variant="outline" className="w-full mt-4">
                Share All with Corporate
              </Button>
            </section>

            {/* Section 3: Corporate Admin Setup */}
            <section className="enterprise-card p-6 animate-fade-in">
              <h2 className="section-title">Corporate Admin Setup</h2>
              
              <div className="space-y-4">
                {adminEmails.map((email, index) => (
                  <div key={index} className="space-y-2">
                    <Label className="field-label">
                      Admin Email {adminEmails.length > 1 ? index + 1 : ""}
                    </Label>
                    <div className="flex gap-2">
                      <Input
                        type="email"
                        placeholder="admin@company.com"
                        value={email}
                        onChange={(e) => updateAdminEmail(index, e.target.value)}
                        className="flex-1"
                      />
                      <Select defaultValue="hr-admin">
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="hr-admin">HR Admin</SelectItem>
                          <SelectItem value="finance">Finance Admin</SelectItem>
                          <SelectItem value="viewer">Viewer</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                ))}

                <Button variant="ghost" size="sm" onClick={addAdminEmail} className="text-accent">
                  + Add Another Admin
                </Button>

                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg mt-4">
                  <div>
                    <Label className="text-sm font-medium">Employee Self-Service</Label>
                    <p className="text-xs text-muted-foreground">
                      Allow employees to access their policy details
                    </p>
                  </div>
                  <Switch checked={selfService} onCheckedChange={setSelfService} />
                </div>
              </div>
            </section>
          </div>

          {/* Section 4: Downstream Activation */}
          <section className="enterprise-card p-6 animate-fade-in">
            <h2 className="section-title">Downstream Activation Checklist</h2>
            <div className="grid grid-cols-2 gap-4">
              {checklistItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className={cn(
                      "flex items-center gap-4 p-4 rounded-lg border transition-all",
                      item.complete
                        ? "bg-success/5 border-success/30"
                        : "bg-muted/30 border-border"
                    )}
                  >
                    <div
                      className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center",
                        item.complete ? "bg-success/20" : "bg-muted"
                      )}
                    >
                      {item.complete ? (
                        <CheckCircle2 className="w-5 h-5 text-success" />
                      ) : (
                        <Icon className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>
                    <div>
                      <p
                        className={cn(
                          "text-sm font-medium",
                          item.complete ? "text-success" : "text-foreground"
                        )}
                      >
                        {item.label}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.complete ? "Completed" : "Pending"}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 p-4 bg-muted/30 rounded-lg flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">SLA Start Date</p>
                <p className="text-lg font-semibold">January 15, 2025</p>
              </div>
              <Badge variant="secondary">Auto-filled</Badge>
            </div>
          </section>

          {/* Final CTA */}
          <div className="flex justify-center pt-6">
            <Button
              size="lg"
              className={cn(
                "gap-2 px-12 py-6 text-lg",
                status === "live"
                  ? "bg-success hover:bg-success/90"
                  : "bg-accent hover:bg-accent/90"
              )}
              onClick={handleGoLive}
              disabled={status === "live"}
            >
              {status === "live" ? (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  Policy is Live
                </>
              ) : (
                <>
                  <Rocket className="w-5 h-5" />
                  Go Live
                </>
              )}
            </Button>
          </div>

          {status === "live" && (
            <div className="text-center text-sm text-muted-foreground animate-fade-in">
              Policy activated • Corporate notified • Claims & servicing workflows enabled
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
