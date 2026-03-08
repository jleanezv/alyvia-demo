"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CreditCard } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface PaymentOption {
  installments: number;
  downPayment: number;
  downPaymentPct: number;
  monthlyPayment: number;
  totalAmount: number;
}

interface PaymentRecommendationProps {
  recommendations: {
    options: PaymentOption[];
    recommendedDownPayment: number;
    recommendedDownPaymentPct: number;
    maxInstallments: number;
  } | null;
  riskLevel: string | null;
}

export function PaymentRecommendation({
  recommendations,
  riskLevel,
}: PaymentRecommendationProps) {
  if (!recommendations) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-indigo-600" />
            Plan de Pago Recomendado
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500 text-sm">
            Complete el reporte crediticio para ver las recomendaciones de pago.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="h-5 w-5 text-indigo-600" />
          Plan de Pago Recomendado
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4 p-3 bg-indigo-50 rounded-lg border border-indigo-100">
          <p className="text-sm text-indigo-800">
            <span className="font-semibold">Anticipo recomendado:</span>{" "}
            {formatCurrency(recommendations.recommendedDownPayment)} (
            {recommendations.recommendedDownPaymentPct}% del total)
          </p>
          <p className="text-sm text-indigo-800 mt-1">
            <span className="font-semibold">Máximo de cuotas:</span>{" "}
            {recommendations.maxInstallments} cuotas
          </p>
        </div>

        <div className="grid gap-3">
          {recommendations.options.map((option) => (
            <div
              key={option.installments}
              className={`border rounded-lg p-4 transition-colors ${
                option.installments === recommendations.maxInstallments
                  ? "border-indigo-300 bg-indigo-50/50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-gray-900">
                    {option.installments}{" "}
                    {option.installments === 1 ? "cuota" : "cuotas"}
                  </p>
                  <p className="text-sm text-gray-500">
                    Anticipo: {formatCurrency(option.downPayment)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg text-indigo-600">
                    {formatCurrency(option.monthlyPayment)}
                    <span className="text-sm font-normal text-gray-500">
                      /mes
                    </span>
                  </p>
                  <p className="text-xs text-gray-400">
                    Total: {formatCurrency(option.totalAmount)}
                  </p>
                </div>
              </div>
              {option.installments === recommendations.maxInstallments && (
                <div className="mt-2">
                  <span className="text-xs font-medium text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded-full">
                    Recomendado
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {riskLevel && (
          <p className="mt-4 text-xs text-gray-400">
            * Las recomendaciones se basan en el análisis del reporte crediticio
            y el nivel de riesgo {riskLevel}.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
