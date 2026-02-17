import { useState, useCallback } from "react";
import { Upload, FileText, X, AlertCircle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./button";

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  accept?: string;
  maxSize?: number;
  className?: string;
}

interface ValidationResult {
  totalRows: number;
  validRecords: number;
  errors: number;
}

export function FileUpload({ onFileSelect, accept = ".csv,.xlsx,.xls", maxSize = 10, className }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [validation, setValidation] = useState<ValidationResult | null>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      processFile(droppedFile);
    }
  }, []);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      processFile(selectedFile);
    }
  }, []);

  const processFile = (f: File) => {
    setFile(f);
    onFileSelect(f);
    // Simulate validation
    setTimeout(() => {
      setValidation({
        totalRows: 156,
        validRecords: 148,
        errors: 8,
      });
    }, 1000);
  };

  const removeFile = () => {
    setFile(null);
    setValidation(null);
  };

  return (
    <div className={cn("space-y-4", className)}>
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          "relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200",
          isDragging ? "border-accent bg-accent/5" : "border-border hover:border-muted-foreground/50",
          file && "border-success bg-success/5"
        )}
      >
        <input
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        
        {file ? (
          <div className="flex items-center justify-center gap-3">
            <FileText className="w-8 h-8 text-success" />
            <div className="text-left">
              <p className="font-medium text-foreground">{file.name}</p>
              <p className="text-sm text-muted-foreground">
                {(file.size / 1024).toFixed(1)} KB
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={(e) => {
                e.preventDefault();
                removeFile();
              }}
              className="ml-2"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        ) : (
          <>
            <Upload className="w-10 h-10 mx-auto text-muted-foreground mb-3" />
            <p className="text-sm font-medium text-foreground">
              Drop your file here, or click to browse
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Supports CSV, Excel files up to {maxSize}MB
            </p>
          </>
        )}
      </div>

      {validation && (
        <div className="enterprise-card p-4 animate-fade-in">
          <h4 className="text-sm font-medium text-foreground mb-3">Validation Status</h4>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-semibold text-foreground">{validation.totalRows}</p>
              <p className="text-xs text-muted-foreground">Total Rows</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold text-success">{validation.validRecords}</p>
              <p className="text-xs text-muted-foreground">Valid Records</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold text-destructive">{validation.errors}</p>
              <p className="text-xs text-muted-foreground">Errors</p>
            </div>
          </div>
          
          {validation.errors > 0 && (
            <div className="flex gap-2 mt-4">
              <Button variant="outline" size="sm" className="text-destructive">
                <AlertCircle className="w-3 h-3 mr-1" />
                View Errors
              </Button>
              <Button variant="outline" size="sm">
                Re-upload File
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
