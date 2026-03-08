import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// POST /api/patients/[id]/consent - Create consent
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();

  const consent = await prisma.consent.create({
    data: {
      patientId: id,
      consentType: body.consentType || "credit_check",
      status: "granted",
      consentText:
        body.consentText ||
        "Autorizo a la clínica a consultar mi información crediticia a través de Veraz/Equifax Argentina con el fin de evaluar opciones de financiamiento para mi tratamiento dental.",
      capturedByUserId: body.capturedByUserId || "user-demo-001",
    },
  });

  return NextResponse.json(consent, { status: 201 });
}
