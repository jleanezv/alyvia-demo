"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, ExternalLink } from "lucide-react";
import { formatDate } from "@/lib/utils";

interface RawReportProps {
  report: {
    providerName: string;
    reportDate: string;
    pdfFilePath: string | null;
  } | null;
}

export function RawReport({ report }: RawReportProps) {
  if (!report) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-indigo-600" />
            Reporte Original
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500 text-sm">
            No se ha cargado un reporte crediticio.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-indigo-600" />
          Reporte Original
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Proveedor</p>
              <p className="font-medium capitalize">{report.providerName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Fecha del reporte</p>
              <p className="font-medium">{formatDate(report.reportDate)}</p>
            </div>
          </div>
          {report.pdfFilePath && (
            <Button
              variant="outline"
              className="w-full"
              onClick={() => window.open(report.pdfFilePath!, "_blank")}
            >
              <FileText className="h-4 w-4 mr-2" />
              Ver reporte PDF
              <ExternalLink className="h-3.5 w-3.5 ml-auto" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
