import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/patients/[id] - Get patient details
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const patient = await prisma.patient.findUnique({
    where: { id },
    include: {
      clinic: true,
      consents: { orderBy: { grantedAt: "desc" } },
      treatmentPlans: { orderBy: { createdAt: "desc" } },
      creditReports: {
        include: { parsedFinancialSignal: true },
        orderBy: { reportDate: "desc" },
      },
    },
  });

  if (!patient) {
    return NextResponse.json({ error: "Patient not found" }, { status: 404 });
  }

  return NextResponse.json(patient);
}
