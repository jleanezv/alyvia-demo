"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Users,
  FileText,
  TrendingUp,
  ArrowRight,
  Activity,
  Shield,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center py-12">
        <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
          <Activity className="h-4 w-4" />
          Demo Alyvia v1.0
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Evaluación Crediticia para
          <br />
          <span className="text-indigo-600">Clínicas Dentales</span>
        </h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-8">
          Analice el perfil financiero de sus pacientes y ofrezca planes de
          financiamiento personalizados basados en datos de Veraz/Equifax.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/patients">
            <Button variant="primary" size="lg">
              <Users className="h-5 w-5 mr-2" />
              Ver Pacientes
            </Button>
          </Link>
          <Link href="/patients/new">
            <Button variant="outline" size="lg">
              Nuevo Paciente
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center">
                <Users className="h-5 w-5 text-indigo-600" />
              </div>
              Gestión de Pacientes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-500">
              Registre pacientes, capture consentimiento y gestione planes de
              tratamiento de forma centralizada.
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
                <FileText className="h-5 w-5 text-emerald-600" />
              </div>
              Análisis Crediticio
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-500">
              Cargue reportes de Veraz/Equifax y obtenga un resumen financiero
              claro sin necesidad de leer el reporte completo.
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-amber-600" />
              </div>
              Recomendación de Pago
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-500">
              Reciba recomendaciones de planes de pago personalizados basados en
              el nivel de riesgo del paciente.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Demo Patients Quick Access */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-indigo-600" />
            Pacientes de Demo
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/patients/patient-demo-001/dashboard"
              className="block p-4 border rounded-lg hover:border-indigo-300 hover:bg-indigo-50/30 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-gray-900">
                    Juan Carlos Rodríguez
                  </p>
                  <p className="text-sm text-gray-500">DNI: 28456789</p>
                </div>
                <span className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800">
                  Riesgo BAJO
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-2">
                Implantes dentales · $450.000 ARS
              </p>
            </Link>

            <Link
              href="/patients/patient-demo-002/dashboard"
              className="block p-4 border rounded-lg hover:border-amber-300 hover:bg-amber-50/30 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-gray-900">
                    Ana Lucía Fernández
                  </p>
                  <p className="text-sm text-gray-500">DNI: 32876543</p>
                </div>
                <span className="inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
                  Riesgo MEDIO
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-2">
                Ortodoncia invisible · $850.000 ARS
              </p>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
