"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Building2, AlertTriangle, Shield } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface FinancialSnapshotProps {
  signals: {
    totalDebtArs: number;
    entityCount: number;
    hasNegativeObservations: boolean;
    negativeObservationCount: number;
    hasBouncedChecks: boolean;
    currentBcraStatus: string;
  } | null;
}

export function FinancialSnapshot({ signals }: FinancialSnapshotProps) {
  if (!signals) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-indigo-600" />
            Resumen Financiero
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500 text-sm">
            No se ha procesado un reporte crediticio.
          </p>
        </CardContent>
      </Card>
    );
  }

  const cards = [
    {
      label: "Deuda Total",
      value: formatCurrency(signals.totalDebtArs),
      icon: DollarSign,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      label: "Entidades Reportadas",
      value: signals.entityCount.toString(),
      icon: Building2,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      label: "Observaciones Negativas",
      value: signals.negativeObservationCount.toString(),
      icon: AlertTriangle,
      color: signals.hasNegativeObservations
        ? "text-amber-600"
        : "text-emerald-600",
      bgColor: signals.hasNegativeObservations
        ? "bg-amber-50"
        : "bg-emerald-50",
    },
    {
      label: "Estado BCRA",
      value: signals.currentBcraStatus,
      icon: Shield,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <DollarSign className="h-5 w-5 text-indigo-600" />
          Resumen Financiero
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {cards.map((card) => (
            <div
              key={card.label}
              className={`${card.bgColor} rounded-lg p-4 border border-gray-100`}
            >
              <div className="flex items-center gap-2 mb-1">
                <card.icon className={`h-4 w-4 ${card.color}`} />
                <span className="text-xs text-gray-500 font-medium">
                  {card.label}
                </span>
              </div>
              <p className={`font-bold text-lg ${card.color}`}>{card.value}</p>
            </div>
          ))}
        </div>
        {signals.hasBouncedChecks && (
          <div className="mt-3 p-3 bg-red-50 rounded-lg border border-red-100">
            <p className="text-sm text-red-700 font-medium">
              Alerta: Se detectaron cheques rechazados
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
