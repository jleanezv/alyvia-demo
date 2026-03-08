import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/patients/[id]/dashboard - Get full dashboard data
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const patient = await prisma.patient.findUnique({
    where: { id },
    include: {
      clinic: true,
      consents: { orderBy: { grantedAt: "desc" }, take: 1 },
      treatmentPlans: { orderBy: { createdAt: "desc" }, take: 1 },
      creditReports: {
        include: { parsedFinancialSignal: true },
        orderBy: { reportDate: "desc" },
        take: 1,
      },
    },
  });

  if (!patient) {
    return NextResponse.json({ error: "Patient not found" }, { status: 404 });
  }

  const latestConsent = patient.consents[0] || null;
  const latestTreatment = patient.treatmentPlans[0] || null;
  const latestReport = patient.creditReports[0] || null;
  const financialSignals = latestReport?.parsedFinancialSignal || null;

  // Generate payment plan recommendations
  let paymentRecommendations = null;
  if (financialSignals && latestTreatment) {
    const totalCost = latestTreatment.totalCostArs;
    const downPaymentPct = financialSignals.recommendedDownPaymentPct;
    const maxInstallments = financialSignals.recommendedMaxInstallments;
    const downPayment = Math.round(totalCost * (downPaymentPct / 100));
    const remaining = totalCost - downPayment;

    const options = [];

    // Generate installment options
    for (let i = maxInstallments; i >= 1; i--) {
      options.push({
        installments: i,
        downPayment,
        downPaymentPct,
        monthlyPayment: Math.round(remaining / i),
        totalAmount: totalCost,
      });
    }

    paymentRecommendations = {
      options,
      recommendedDownPayment: downPayment,
      recommendedDownPaymentPct: downPaymentPct,
      maxInstallments,
    };
  }

  return NextResponse.json({
    patient: {
      id: patient.id,
      firstName: patient.firstName,
      lastName: patient.lastName,
      fullName: patient.fullName,
      dni: patient.dni,
      cuilCuit: patient.cuilCuit,
      age: patient.age,
      gender: patient.gender,
      phone: patient.phone,
      email: patient.email,
      primaryAddress: patient.primaryAddress,
      city: patient.city,
      province: patient.province,
    },
    clinic: patient.clinic,
    consent: latestConsent,
    treatment: latestTreatment,
    creditReport: latestReport
      ? {
          id: latestReport.id,
          providerName: latestReport.providerName,
          reportDate: latestReport.reportDate,
          parseStatus: latestReport.parseStatus,
          pdfFilePath: latestReport.pdfFilePath,
        }
      : null,
    financialSignals,
    paymentRecommendations,
  });
}
