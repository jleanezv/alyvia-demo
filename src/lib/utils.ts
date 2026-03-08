import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("es-AR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(d);
}

export function getRiskColor(riskLevel: string): string {
  switch (riskLevel.toUpperCase()) {
    case "LOW":
      return "bg-emerald-100 text-emerald-800 border-emerald-200";
    case "MEDIUM":
      return "bg-amber-100 text-amber-800 border-amber-200";
    case "HIGH":
      return "bg-red-100 text-red-800 border-red-200";
    default:
      return "bg-gray-100 text-gray-800 border-gray-200";
  }
}

export function getRiskDescription(riskLevel: string): string {
  switch (riskLevel.toUpperCase()) {
    case "LOW":
      return "El paciente presenta un perfil crediticio saludable con bajo nivel de endeudamiento y sin observaciones negativas. Se recomienda ofrecer planes de financiamiento con condiciones favorables.";
    case "MEDIUM":
      return "El paciente presenta un perfil crediticio moderado. Existe cierto nivel de endeudamiento u observaciones que requieren atención. Se recomienda planes con anticipo y plazos moderados.";
    case "HIGH":
      return "El paciente presenta un perfil crediticio con riesgo elevado. Se recomienda evaluar cuidadosamente antes de ofrecer financiamiento, o requerir mayor anticipo y plazos cortos.";
    default:
      return "No se ha podido determinar el nivel de riesgo.";
  }
}
