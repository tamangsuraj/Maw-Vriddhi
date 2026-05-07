import { Button } from "@/components/ui/button";
import { exportElementAsPDF } from "@/lib/exportPDF";
import { FileDown, Loader2 } from "lucide-react";
import { useState } from "react";

export function ExportPdfButton(props: {
  targetRef: React.RefObject<HTMLElement | null>;
  filename: string;
  title?: string;
}) {
  const [exporting, setExporting] = useState(false);

  return (
    <Button
      size="sm"
      className="gap-2 text-xs"
      onClick={async () => {
        if (!props.targetRef.current) return;
        setExporting(true);
        try {
          await exportElementAsPDF(props.targetRef.current, props.filename, props.title);
        } finally {
          setExporting(false);
        }
      }}
      disabled={exporting}
      data-testid="button-export-pdf"
    >
      {exporting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <FileDown className="w-3.5 h-3.5" />}
      {exporting ? "Exporting…" : "Export PDF"}
    </Button>
  );
}

