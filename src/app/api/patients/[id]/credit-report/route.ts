import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// POST /api/patients/[id]/credit-report - Upload credit report (demo: associates pre-parsed data)
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();

  // In demo mode, we create the credit report and associate it with pre-parsed data
  // The pdfFilePath points to the uploaded file in /public/reports/
  const creditReport = await prisma.creditReport.create({
    data: {
      patientId: id,
      providerName: body.providerName || "veraz",
      sourceType: "uploaded_pdf",
      pdfFilePath: body.pdfFilePath || null,
      reportDate: new Date(),
      parseStatus: "completed",
      parsedFinancialSignal: body.financialSignals
        ? {
            create: {
              totalDebtArs: parseFloat(body.financialSignals.totalDebtArs),
              entityCount: parseInt(body.financialSignals.entityCount),
              hasNegativeObservations:
                body.financialSignals.hasNegativeObservations || false,
              negativeObservationCount:
                parseInt(body.financialSignals.negativeObservationCount) || 0,
              hasBouncedChecks:
                body.financialSignals.hasBouncedChecks || false,
              currentBcraStatus:
                body.financialSignals.currentBcraStatus || "Normal",
              riskLevel: body.financialSignals.riskLevel || "MEDIUM",
              recommendedMaxInstallments:
                parseInt(body.financialSignals.recommendedMaxInstallments) || 3,
              recommendedDownPaymentPct:
                parseFloat(body.financialSignals.recommendedDownPaymentPct) ||
                30,
            },
          }
        : undefined,
    },
    include: {
      parsedFinancialSignal: true,
    },
  });

  return NextResponse.json(creditReport, { status: 201 });
}
