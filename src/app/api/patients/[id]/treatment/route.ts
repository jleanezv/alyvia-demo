import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// POST /api/patients/[id]/treatment - Create treatment plan
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();

  const patient = await prisma.patient.findUnique({ where: { id } });
  if (!patient) {
    return NextResponse.json({ error: "Patient not found" }, { status: 404 });
  }

  const treatmentPlan = await prisma.treatmentPlan.create({
    data: {
      patientId: id,
      clinicId: patient.clinicId,
      treatmentType: body.treatmentType,
      description: body.description || null,
      totalCostArs: parseFloat(body.totalCostArs),
      upfrontPaymentArs: body.upfrontPaymentArs
        ? parseFloat(body.upfrontPaymentArs)
        : null,
      desiredMonthlyPaymentArs: body.desiredMonthlyPaymentArs
        ? parseFloat(body.desiredMonthlyPaymentArs)
        : null,
    },
  });

  return NextResponse.json(treatmentPlan, { status: 201 });
}
