"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, MapPin, Phone, Mail, IdCard } from "lucide-react";

interface PatientProfileProps {
  patient: {
    fullName: string;
    dni: string;
    age: number | null;
    gender: string | null;
    city: string | null;
    province: string | null;
    phone: string | null;
    email: string | null;
    primaryAddress: string | null;
  };
  consent: {
    status: string;
    grantedAt: string;
  } | null;
}

export function PatientProfile({ patient, consent }: PatientProfileProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="flex items-center gap-2">
          <User className="h-5 w-5 text-indigo-600" />
          Perfil del Paciente
        </CardTitle>
        {consent ? (
          <Badge variant="success">Consentimiento otorgado</Badge>
        ) : (
          <Badge variant="warning">Sin consentimiento</Badge>
        )}
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-500">Nombre completo</p>
            <p className="font-medium">{patient.fullName}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 flex items-center gap-1">
              <IdCard className="h-3.5 w-3.5" /> DNI
            </p>
            <p className="font-medium">{patient.dni}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Edad</p>
            <p className="font-medium">
              {patient.age ? `${patient.age} años` : "—"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" /> Ciudad
            </p>
            <p className="font-medium">
              {patient.city}
              {patient.province ? `, ${patient.province}` : ""}
            </p>
          </div>
          {patient.phone && (
            <div>
              <p className="text-sm text-gray-500 flex items-center gap-1">
                <Phone className="h-3.5 w-3.5" /> Teléfono
              </p>
              <p className="font-medium">{patient.phone}</p>
            </div>
          )}
          {patient.email && (
            <div>
              <p className="text-sm text-gray-500 flex items-center gap-1">
                <Mail className="h-3.5 w-3.5" /> Email
              </p>
              <p className="font-medium">{patient.email}</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
