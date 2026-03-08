"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck } from "lucide-react";
import { getRiskColor, getRiskDescription } from "@/lib/utils";

interface RiskLevelProps {
  riskLevel: string | null;
}

export function RiskLevel({ riskLevel }: RiskLevelProps) {
  if (!riskLevel) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-indigo-600" />
            Nivel de Riesgo Alyvia
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500 text-sm">
            No se ha determinado el nivel de riesgo.
          </p>
        </CardContent>
      </Card>
    );
  }

  const riskColorClass = getRiskColor(riskLevel);
  const riskDescription = getRiskDescription(riskLevel);

  const riskLabels: Record<string, string> = {
    LOW: "BAJO",
    MEDIUM: "MEDIO",
    HIGH: "ALTO",
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-indigo-600" />
          Nivel de Riesgo Alyvia
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4 mb-4">
          <div
            className={`${riskColorClass} border-2 rounded-xl px-6 py-3 text-center`}
          >
            <p className="text-2xl font-bold">
              {riskLabels[riskLevel.toUpperCase()] || riskLevel}
            </p>
            <p className="text-xs font-medium opacity-80">Nivel de riesgo</p>
          </div>
          <div className="flex-1">
            <div className="flex gap-1.5">
              {["LOW", "MEDIUM", "HIGH"].map((level) => (
                <div
                  key={level}
                  className={`h-2.5 flex-1 rounded-full ${
                    level === riskLevel.toUpperCase()
                      ? level === "LOW"
                        ? "bg-emerald-500"
                        : level === "MEDIUM"
                        ? "bg-amber-500"
                        : "bg-red-500"
                      : "bg-gray-200"
                  }`}
                />
              ))}
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-[10px] text-gray-400">Bajo</span>
              <span className="text-[10px] text-gray-400">Medio</span>
              <span className="text-[10px] text-gray-400">Alto</span>
            </div>
          </div>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed">
          {riskDescription}
        </p>
      </CardContent>
    </Card>
  );
}
