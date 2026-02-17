import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "@/components/layout/PageHeader";
import { Stepper } from "@/components/ui/stepper";
import { FileUpload } from "@/components/ui/file-upload";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Download, ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, label: "Corporate Details", description: "Company information" },
  { id: 2, label: "Coverage Setup", description: "Policy configuration" },
  { id: 3, label: "Census Upload", description: "Employee data" },
  { id: 4, label: "Pricing Preview", description: "Premium summary" },
];

const industries = [
  "Technology",
  "Healthcare",
  "Manufacturing",
  "Financial Services",
  "Retail",
  "Education",
  "Construction",
  "Hospitality",
];

const locations = [
  "North Region",
  "South Region",
  "East Region",
  "West Region",
  "Metro Cities",
];

export default function CorporatePolicySetup() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [date, setDate] = useState<Date>();
  const [brokerInvolved, setBrokerInvolved] = useState(false);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [policyType, setPolicyType] = useState("group-health");
  const [coverageScope, setCoverageScope] = useState<string[]>(["employees"]);

  const toggleLocation = (location: string) => {
    setSelectedLocations((prev) =>
      prev.includes(location)
        ? prev.filter((l) => l !== location)
        : [...prev, location]
    );
  };

  const toggleCoverage = (scope: string) => {
    setCoverageScope((prev) =>
      prev.includes(scope)
        ? prev.filter((s) => s !== scope)
        : [...prev, scope]
    );
  };

  const handleProceed = () => {
    navigate("/risk-review");
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <PageHeader
          title="Corporate Policy Setup"
          description="Create a new corporate insurance policy"
        />

        <div className="mt-8 grid grid-cols-12 gap-8">
          {/* Left Panel - Stepper */}
          <div className="col-span-3">
            <div className="enterprise-card p-6 sticky top-6">
              <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">
                Progress
              </h3>
              <Stepper steps={steps} currentStep={currentStep} />
            </div>
          </div>

          {/* Main Content */}
          <div className="col-span-9 space-y-6">
            {/* Section 1: Corporate Account Details */}
            <section className="enterprise-card p-6 animate-fade-in">
              <h2 className="section-title">Corporate Account Details</h2>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="company-name" className="field-label">
                    Company Name
                  </Label>
                  <Input
                    id="company-name"
                    placeholder="Enter company name"
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="industry" className="field-label">
                    Industry Type
                  </Label>
                  <Select>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select industry" />
                    </SelectTrigger>
                    <SelectContent>
                      {industries.map((industry) => (
                        <SelectItem key={industry} value={industry.toLowerCase()}>
                          {industry}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="employee-count" className="field-label">
                    Employee Count
                  </Label>
                  <Input
                    id="employee-count"
                    type="number"
                    placeholder="e.g., 500"
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="field-label">Operating Locations</Label>
                  <div className="flex flex-wrap gap-2">
                    {locations.map((location) => (
                      <Badge
                        key={location}
                        variant={selectedLocations.includes(location) ? "default" : "outline"}
                        className={cn(
                          "cursor-pointer transition-all",
                          selectedLocations.includes(location)
                            ? "bg-accent text-accent-foreground hover:bg-accent/90"
                            : "hover:bg-muted"
                        )}
                        onClick={() => toggleLocation(location)}
                      >
                        {location}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="col-span-2 flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div>
                    <Label className="text-sm font-medium">Broker Involved</Label>
                    <p className="text-xs text-muted-foreground">
                      Is a broker facilitating this policy?
                    </p>
                  </div>
                  <Switch
                    checked={brokerInvolved}
                    onCheckedChange={setBrokerInvolved}
                  />
                </div>
              </div>
            </section>

            {/* Section 2: Coverage Definition */}
            <section className="enterprise-card p-6 animate-fade-in">
              <h2 className="section-title">Coverage Definition</h2>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <Label className="field-label">Policy Type</Label>
                  <RadioGroup value={policyType} onValueChange={setPolicyType}>
                    <div className="space-y-3">
                      {[
                        { value: "group-health", label: "Group Health", desc: "Comprehensive medical coverage" },
                        { value: "group-life", label: "Group Life", desc: "Life insurance benefits" },
                        { value: "gpa", label: "GPA", desc: "Group Personal Accident" },
                      ].map((type) => (
                        <label
                          key={type.value}
                          className={cn(
                            "flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all",
                            policyType === type.value
                              ? "border-accent bg-accent/5"
                              : "border-border hover:border-muted-foreground/50"
                          )}
                        >
                          <RadioGroupItem value={type.value} />
                          <div>
                            <p className="text-sm font-medium">{type.label}</p>
                            <p className="text-xs text-muted-foreground">{type.desc}</p>
                          </div>
                        </label>
                      ))}
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-6">
                  <div className="space-y-3">
                    <Label className="field-label">Coverage Scope</Label>
                    {[
                      { id: "employees", label: "Employees", desc: "All active employees" },
                      { id: "dependents", label: "Dependents", desc: "Spouse and children" },
                      { id: "executives", label: "Executives Only", desc: "Senior management" },
                    ].map((scope) => (
                      <label
                        key={scope.id}
                        className={cn(
                          "flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all",
                          coverageScope.includes(scope.id)
                            ? "border-accent bg-accent/5"
                            : "border-border hover:border-muted-foreground/50"
                        )}
                      >
                        <Checkbox
                          checked={coverageScope.includes(scope.id)}
                          onCheckedChange={() => toggleCoverage(scope.id)}
                        />
                        <div>
                          <p className="text-sm font-medium">{scope.label}</p>
                          <p className="text-xs text-muted-foreground">{scope.desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="field-label">Policy Start Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full h-11 justify-start text-left font-normal",
                          !date && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : "Select start date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label className="field-label">Policy Tenure</Label>
                  <Select>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select tenure" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1y">1 Year</SelectItem>
                      <SelectItem value="2y">2 Years</SelectItem>
                      <SelectItem value="3y">3 Years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </section>

            {/* Section 3: Employee Census Upload */}
            <section className="enterprise-card p-6 animate-fade-in">
              <div className="flex items-center justify-between mb-4">
                <h2 className="section-title mb-0">Employee Census Upload</h2>
                <Button variant="link" size="sm" className="text-accent">
                  <Download className="w-4 h-4 mr-1" />
                  Download Sample Template
                </Button>
              </div>
              <FileUpload
                onFileSelect={(file) => {
                  console.log("File selected:", file);
                  setCurrentStep(3);
                }}
              />
            </section>

            {/* Section 4: Pricing Preview */}
            <section className="enterprise-card p-6 animate-fade-in">
              <div className="flex items-center justify-between mb-4">
                <h2 className="section-title mb-0">Pricing Preview</h2>
                <Badge variant="outline" className="text-warning border-warning">
                  Estimated
                </Badge>
              </div>
              <div className="overflow-hidden rounded-lg border border-border">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                        Item
                      </th>
                      <th className="px-4 py-3 text-right text-sm font-medium text-muted-foreground">
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    <tr>
                      <td className="px-4 py-3 text-sm">Base Premium</td>
                      <td className="px-4 py-3 text-sm text-right font-medium">
                        ₹12,50,000
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm">Loadings</td>
                      <td className="px-4 py-3 text-sm text-right font-medium">
                        ₹1,25,000
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm">Riders</td>
                      <td className="px-4 py-3 text-sm text-right font-medium">
                        ₹75,000
                      </td>
                    </tr>
                    <tr className="bg-muted/30">
                      <td className="px-4 py-4 text-sm font-semibold">
                        Total Premium
                      </td>
                      <td className="px-4 py-4 text-right text-lg font-bold text-accent">
                        ₹14,50,000
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* CTA */}
            <div className="flex justify-end pt-4">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
                onClick={handleProceed}
              >
                Proceed to Review & Approval
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
