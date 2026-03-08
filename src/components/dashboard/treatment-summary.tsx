"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Stethoscope } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface TreatmentSummaryProps {
  treatment: {
    treatmentType: string;
    description: string | null;
    totalCostArs: number;
    upfrontPaymentArs: number | null;
    desiredMonthlyPaymentArs: number | null;
  } | null;
}

export function TreatmentSummary({ treatment }: TreatmentSummaryProps) {
  if (!treatment) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Stethoscope className="h-5 w-5 text-indigo-600" />
            Plan de Tratamiento
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500 text-sm">
            No se ha registrado un plan de tratamiento.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Stethoscope className="h-5 w-5 text-indigo-600" />
          Plan de Tratamiento
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-500">Tipo de tratamiento</p>
            <p className="font-medium">{treatment.treatmentType}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Costo total</p>
            <p className="font-semibold text-lg text-gray-900">
              {formatCurrency(treatment.totalCostArs)}
            </p>
          </div>
          {treatment.description && (
            <div className="col-span-2">
              <p className="text-sm text-gray-500">Descripción</p>
              <p className="font-medium text-sm">{treatment.description}</p>
            </div>
          )}
          {treatment.desiredMonthlyPaymentArs && (
            <div>
              <p className="text-sm text-gray-500">Cuota deseada</p>
              <p className="font-medium">
                {formatCurrency(treatment.desiredMonthlyPaymentArs)}/mes
              </p>
            </div>
          )}
          {treatment.upfrontPaymentArs && (
            <div>
              <p className="text-sm text-gray-500">Anticipo ofrecido</p>
              <p className="font-medium">
                {formatCurrency(treatment.upfrontPaymentArs)}
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
