"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Plus,
  Users,
  ArrowRight,
  ChevronRight,
} from "lucide-react";

interface Patient {
  id: string;
  fullName: string;
  dni: string;
  age: number | null;
  city: string | null;
  province: string | null;
  phone: string | null;
  email: string | null;
  consents: Array<{ status: string }>;
  creditReports: Array<{
    parsedFinancialSignal: { riskLevel: string } | null;
  }>;
}

export default function PatientsPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPatients();
  }, []);

  async function fetchPatients(query?: string) {
    setLoading(true);
    const url = query ? `/api/patients?q=${encodeURIComponent(query)}` : "/api/patients";
    const res = await fetch(url);
    const data = await res.json();
    setPatients(data);
    setLoading(false);
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    fetchPatients(searchQuery);
  }

  function getRiskBadge(patient: Patient) {
    const report = patient.creditReports?.[0];
    const signal = report?.parsedFinancialSignal;
    if (!signal) return null;

    const variantMap: Record<string, "success" | "warning" | "danger"> = {
      LOW: "success",
      MEDIUM: "warning",
      HIGH: "danger",
    };

    const labelMap: Record<string, string> = {
      LOW: "Riesgo Bajo",
      MEDIUM: "Riesgo Medio",
      HIGH: "Riesgo Alto",
    };

    return (
      <Badge variant={variantMap[signal.riskLevel] || "secondary"}>
        {labelMap[signal.riskLevel] || signal.riskLevel}
      </Badge>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Users className="h-6 w-6 text-indigo-600" />
            Pacientes
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Gestione pacientes y acceda a sus dashboards financieros
          </p>
        </div>
        <Link href="/patients/new">
          <Button variant="primary">
            <Plus className="h-4 w-4 mr-1" />
            Nuevo Paciente
          </Button>
        </Link>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Buscar por nombre, DNI o email..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button type="submit" variant="outline">
          Buscar
        </Button>
      </form>

      {/* Patients List */}
      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-500">Cargando pacientes...</p>
        </div>
      ) : patients.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <Users className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No se encontraron pacientes</p>
            <Link href="/patients/new" className="mt-4 inline-block">
              <Button variant="primary" size="sm">
                <Plus className="h-4 w-4 mr-1" />
                Crear Paciente
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {patients.map((patient) => (
            <Card
              key={patient.id}
              className="hover:shadow-md transition-shadow"
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-indigo-700">
                        {patient.fullName
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        {patient.fullName}
                      </p>
                      <p className="text-sm text-gray-500">
                        DNI: {patient.dni}
                        {patient.age ? ` · ${patient.age} años` : ""}
                        {patient.city ? ` · ${patient.city}` : ""}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {patient.consents?.length > 0 && (
                      <Badge variant="success" className="text-xs">
                        Consentimiento
                      </Badge>
                    )}
                    {getRiskBadge(patient)}
                    <Link href={`/patients/${patient.id}/dashboard`}>
                      <Button variant="ghost" size="sm">
                        Dashboard
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
