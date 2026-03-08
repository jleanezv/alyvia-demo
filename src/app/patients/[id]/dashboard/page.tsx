"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { PatientProfile } from "@/components/dashboard/patient-profile";
import { TreatmentSummary } from "@/components/dashboard/treatment-summary";
import { FinancialSnapshot } from "@/components/dashboard/financial-snapshot";
import { RiskLevel } from "@/components/dashboard/risk-level";
import { PaymentRecommendation } from "@/components/dashboard/payment-recommendation";
import { RawReport } from "@/components/dashboard/raw-report";
import {
  ArrowLeft,
  LayoutDashboard,
  CheckCircle,
  Upload,
  Stethoscope,
  Loader2,
} from "lucide-react";

interface DashboardData {
  patient: {
    id: string;
    fullName: string;
    dni: string;
    age: number | null;
    gender: string | null;
    city: string | null;
    province: string | null;
    phone: string | null;
    email: string | null;
    primaryAddress: string | null;
    cuilCuit: string | null;
  };
  clinic: { name: string } | null;
  consent: { status: string; grantedAt: string } | null;
  treatment: {
    treatmentType: string;
    description: string | null;
    totalCostArs: number;
    upfrontPaymentArs: number | null;
    desiredMonthlyPaymentArs: number | null;
  } | null;
  creditReport: {
    providerName: string;
    reportDate: string;
    pdfFilePath: string | null;
  } | null;
  financialSignals: {
    totalDebtArs: number;
    entityCount: number;
    hasNegativeObservations: boolean;
    negativeObservationCount: number;
    hasBouncedChecks: boolean;
    currentBcraStatus: string;
    riskLevel: string;
    recommendedMaxInstallments: number;
    recommendedDownPaymentPct: number;
  } | null;
  paymentRecommendations: {
    options: Array<{
      installments: number;
      downPayment: number;
      downPaymentPct: number;
      monthlyPayment: number;
      totalAmount: number;
    }>;
    recommendedDownPayment: number;
    recommendedDownPaymentPct: number;
    maxInstallments: number;
  } | null;
}

export default function DashboardPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeStep, setActiveStep] = useState<string | null>(null);

  // Consent form
  const [consentLoading, setConsentLoading] = useState(false);

  // Treatment form
  const [treatmentForm, setTreatmentForm] = useState({
    treatmentType: "",
    description: "",
    totalCostArs: "",
    upfrontPaymentArs: "",
    desiredMonthlyPaymentArs: "",
  });
  const [treatmentLoading, setTreatmentLoading] = useState(false);

  // Credit report form
  const [reportForm, setReportForm] = useState({
    riskLevel: "LOW",
    totalDebtArs: "",
    entityCount: "",
    hasNegativeObservations: false,
    negativeObservationCount: "0",
    currentBcraStatus: "1 - Normal",
    recommendedMaxInstallments: "",
    recommendedDownPaymentPct: "",
  });
  const [reportLoading, setReportLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<string>("");

  useEffect(() => {
    fetchDashboard();
  }, [resolvedParams.id]);

  async function fetchDashboard() {
    setLoading(true);
    const res = await fetch(`/api/patients/${resolvedParams.id}/dashboard`);
    if (res.ok) {
      const dashData = await res.json();
      setData(dashData);

      // Determine active step
      if (!dashData.consent) {
        setActiveStep("consent");
      } else if (!dashData.treatment) {
        setActiveStep("treatment");
      } else if (!dashData.creditReport) {
        setActiveStep("report");
      } else {
        setActiveStep(null);
      }
    }
    setLoading(false);
  }

  async function handleConsentGrant() {
    setConsentLoading(true);
    await fetch(`/api/patients/${resolvedParams.id}/consent`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ consentType: "credit_check" }),
    });
    setConsentLoading(false);
    fetchDashboard();
  }

  async function handleTreatmentSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTreatmentLoading(true);
    await fetch(`/api/patients/${resolvedParams.id}/treatment`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(treatmentForm),
    });
    setTreatmentLoading(false);
    fetchDashboard();
  }

  async function handleReportSubmit(e: React.FormEvent) {
    e.preventDefault();
    setReportLoading(true);
    await fetch(`/api/patients/${resolvedParams.id}/credit-report`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        pdfFilePath: selectedFile || "/reports/reporte-patient-a.pdf",
        financialSignals: {
          totalDebtArs: reportForm.totalDebtArs,
          entityCount: reportForm.entityCount,
          hasNegativeObservations: reportForm.hasNegativeObservations,
          negativeObservationCount: reportForm.negativeObservationCount,
          currentBcraStatus: reportForm.currentBcraStatus,
          riskLevel: reportForm.riskLevel,
          recommendedMaxInstallments: reportForm.recommendedMaxInstallments,
          recommendedDownPaymentPct: reportForm.recommendedDownPaymentPct,
        },
      }),
    });
    setReportLoading(false);
    fetchDashboard();
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
        <span className="ml-3 text-gray-500">Cargando dashboard...</span>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">Paciente no encontrado</p>
        <Link href="/patients" className="mt-4 inline-block">
          <Button variant="outline">Volver a pacientes</Button>
        </Link>
      </div>
    );
  }

  const hasFullDashboard =
    data.consent && data.treatment && data.creditReport && data.financialSignals;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/patients">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <LayoutDashboard className="h-6 w-6 text-indigo-600" />
            Dashboard Financiero
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {data.patient.fullName} · DNI: {data.patient.dni}
            {data.clinic ? ` · ${data.clinic.name}` : ""}
          </p>
        </div>
      </div>

      {/* Workflow Steps (show when not all steps complete) */}
      {!hasFullDashboard && (
        <Card className="border-indigo-200 bg-indigo-50/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-6">
              <StepIndicator
                step={1}
                label="Consentimiento"
                done={!!data.consent}
                active={activeStep === "consent"}
              />
              <div className="h-px bg-gray-300 flex-1" />
              <StepIndicator
                step={2}
                label="Tratamiento"
                done={!!data.treatment}
                active={activeStep === "treatment"}
              />
              <div className="h-px bg-gray-300 flex-1" />
              <StepIndicator
                step={3}
                label="Reporte Crediticio"
                done={!!data.creditReport}
                active={activeStep === "report"}
              />
              <div className="h-px bg-gray-300 flex-1" />
              <StepIndicator
                step={4}
                label="Dashboard"
                done={!!hasFullDashboard}
                active={false}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step: Consent */}
      {activeStep === "consent" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <CheckCircle className="h-5 w-5 text-indigo-600" />
              Paso 1: Capturar Consentimiento
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              El paciente debe autorizar la consulta de su información
              crediticia a través de Veraz/Equifax Argentina.
            </p>
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 mb-4">
              <p className="text-sm text-gray-700 italic">
                &ldquo;Autorizo a la clínica a consultar mi información crediticia a
                través de Veraz/Equifax Argentina con el fin de evaluar opciones
                de financiamiento para mi tratamiento dental.&rdquo;
              </p>
            </div>
            <Button
              variant="primary"
              onClick={handleConsentGrant}
              disabled={consentLoading}
            >
              {consentLoading ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <CheckCircle className="h-4 w-4 mr-2" />
              )}
              Registrar Consentimiento
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Step: Treatment */}
      {activeStep === "treatment" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Stethoscope className="h-5 w-5 text-indigo-600" />
              Paso 2: Registrar Plan de Tratamiento
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleTreatmentSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="treatmentType">Tipo de tratamiento *</Label>
                  <Input
                    id="treatmentType"
                    value={treatmentForm.treatmentType}
                    onChange={(e) =>
                      setTreatmentForm({
                        ...treatmentForm,
                        treatmentType: e.target.value,
                      })
                    }
                    required
                    placeholder="Ej: Implantes dentales"
                  />
                </div>
                <div>
                  <Label htmlFor="totalCostArs">Costo total (ARS) *</Label>
                  <Input
                    id="totalCostArs"
                    type="number"
                    value={treatmentForm.totalCostArs}
                    onChange={(e) =>
                      setTreatmentForm({
                        ...treatmentForm,
                        totalCostArs: e.target.value,
                      })
                    }
                    required
                    placeholder="450000"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="description">Descripción</Label>
                <Textarea
                  id="description"
                  value={treatmentForm.description}
                  onChange={(e) =>
                    setTreatmentForm({
                      ...treatmentForm,
                      description: e.target.value,
                    })
                  }
                  placeholder="Descripción del tratamiento..."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="upfrontPaymentArs">Anticipo (ARS)</Label>
                  <Input
                    id="upfrontPaymentArs"
                    type="number"
                    value={treatmentForm.upfrontPaymentArs}
                    onChange={(e) =>
                      setTreatmentForm({
                        ...treatmentForm,
                        upfrontPaymentArs: e.target.value,
                      })
                    }
                    placeholder="90000"
                  />
                </div>
                <div>
                  <Label htmlFor="desiredMonthlyPaymentArs">
                    Cuota mensual deseada (ARS)
                  </Label>
                  <Input
                    id="desiredMonthlyPaymentArs"
                    type="number"
                    value={treatmentForm.desiredMonthlyPaymentArs}
                    onChange={(e) =>
                      setTreatmentForm({
                        ...treatmentForm,
                        desiredMonthlyPaymentArs: e.target.value,
                      })
                    }
                    placeholder="60000"
                  />
                </div>
              </div>
              <Button variant="primary" type="submit" disabled={treatmentLoading}>
                {treatmentLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  <Stethoscope className="h-4 w-4 mr-2" />
                )}
                Guardar Tratamiento
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Step: Credit Report Upload */}
      {activeStep === "report" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Upload className="h-5 w-5 text-indigo-600" />
              Paso 3: Cargar Reporte Crediticio
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleReportSubmit} className="space-y-4">
              <div>
                <Label>Seleccionar reporte PDF (demo)</Label>
                <Select
                  value={selectedFile}
                  onChange={(e) => setSelectedFile(e.target.value)}
                >
                  <option value="/reports/reporte-patient-a.pdf">
                    Reporte A - Perfil bajo riesgo
                  </option>
                  <option value="/reports/reporte-patient-b.pdf">
                    Reporte B - Perfil riesgo medio
                  </option>
                </Select>
                <p className="text-xs text-gray-400 mt-1">
                  En producción, aquí se cargaría el PDF real del reporte Veraz.
                </p>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium text-sm text-gray-700 mb-3">
                  Señales financieras pre-cargadas (demo)
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Nivel de riesgo</Label>
                    <Select
                      value={reportForm.riskLevel}
                      onChange={(e) =>
                        setReportForm({
                          ...reportForm,
                          riskLevel: e.target.value,
                        })
                      }
                    >
                      <option value="LOW">BAJO</option>
                      <option value="MEDIUM">MEDIO</option>
                      <option value="HIGH">ALTO</option>
                    </Select>
                  </div>
                  <div>
                    <Label>Deuda total (ARS)</Label>
                    <Input
                      type="number"
                      value={reportForm.totalDebtArs}
                      onChange={(e) =>
                        setReportForm({
                          ...reportForm,
                          totalDebtArs: e.target.value,
                        })
                      }
                      required
                      placeholder="80000"
                    />
                  </div>
                  <div>
                    <Label>Entidades reportadas</Label>
                    <Input
                      type="number"
                      value={reportForm.entityCount}
                      onChange={(e) =>
                        setReportForm({
                          ...reportForm,
                          entityCount: e.target.value,
                        })
                      }
                      required
                      placeholder="1"
                    />
                  </div>
                  <div>
                    <Label>Estado BCRA</Label>
                    <Select
                      value={reportForm.currentBcraStatus}
                      onChange={(e) =>
                        setReportForm({
                          ...reportForm,
                          currentBcraStatus: e.target.value,
                        })
                      }
                    >
                      <option value="1 - Normal">1 - Normal</option>
                      <option value="2 - Con seguimiento especial">
                        2 - Con seguimiento especial
                      </option>
                      <option value="3 - Con problemas">
                        3 - Con problemas
                      </option>
                      <option value="4 - Alto riesgo">
                        4 - Alto riesgo de insolvencia
                      </option>
                      <option value="5 - Irrecuperable">5 - Irrecuperable</option>
                    </Select>
                  </div>
                  <div>
                    <Label>Obs. negativas</Label>
                    <Input
                      type="number"
                      value={reportForm.negativeObservationCount}
                      onChange={(e) =>
                        setReportForm({
                          ...reportForm,
                          negativeObservationCount: e.target.value,
                          hasNegativeObservations:
                            parseInt(e.target.value) > 0,
                        })
                      }
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <Label>Max cuotas recomendadas</Label>
                    <Input
                      type="number"
                      value={reportForm.recommendedMaxInstallments}
                      onChange={(e) =>
                        setReportForm({
                          ...reportForm,
                          recommendedMaxInstallments: e.target.value,
                        })
                      }
                      required
                      placeholder="6"
                    />
                  </div>
                  <div>
                    <Label>% anticipo recomendado</Label>
                    <Input
                      type="number"
                      value={reportForm.recommendedDownPaymentPct}
                      onChange={(e) =>
                        setReportForm({
                          ...reportForm,
                          recommendedDownPaymentPct: e.target.value,
                        })
                      }
                      required
                      placeholder="20"
                    />
                  </div>
                </div>
              </div>

              <Button variant="primary" type="submit" disabled={reportLoading}>
                {reportLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  <Upload className="h-4 w-4 mr-2" />
                )}
                Cargar Reporte y Analizar
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Full Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PatientProfile patient={data.patient} consent={data.consent} />
        <TreatmentSummary treatment={data.treatment} />
      </div>

      {data.financialSignals && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <FinancialSnapshot signals={data.financialSignals} />
            <RiskLevel riskLevel={data.financialSignals.riskLevel} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PaymentRecommendation
              recommendations={data.paymentRecommendations}
              riskLevel={data.financialSignals.riskLevel}
            />
            <RawReport report={data.creditReport} />
          </div>
        </>
      )}
    </div>
  );
}

function StepIndicator({
  step,
  label,
  done,
  active,
}: {
  step: number;
  label: string;
  done: boolean;
  active: boolean;
}) {
  return (
    <div className="flex items-center gap-2">
      <div
        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
          done
            ? "bg-emerald-500 text-white"
            : active
            ? "bg-indigo-600 text-white"
            : "bg-gray-200 text-gray-500"
        }`}
      >
        {done ? (
          <CheckCircle className="h-4 w-4" />
        ) : (
          step
        )}
      </div>
      <span
        className={`text-xs font-medium ${
          done
            ? "text-emerald-700"
            : active
            ? "text-indigo-700"
            : "text-gray-400"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
