import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/patients - List all patients or search
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get("q");

  const patients = await prisma.patient.findMany({
    where: query
      ? {
          OR: [
            { fullName: { contains: query, mode: "insensitive" } },
            { dni: { contains: query } },
            { email: { contains: query, mode: "insensitive" } },
          ],
        }
      : undefined,
    include: {
      clinic: true,
      consents: { orderBy: { grantedAt: "desc" }, take: 1 },
      creditReports: {
        include: { parsedFinancialSignal: true },
        orderBy: { reportDate: "desc" },
        take: 1,
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(patients);
}

// POST /api/patients - Create a new patient
export async function POST(request: NextRequest) {
  const body = await request.json();

  const patient = await prisma.patient.create({
    data: {
      clinicId: body.clinicId || "clinic-demo-001",
      firstName: body.firstName,
      lastName: body.lastName,
      fullName: `${body.firstName} ${body.lastName}`,
      dni: body.dni,
      cuilCuit: body.cuilCuit || null,
      gender: body.gender || null,
      birthDate: body.birthDate ? new Date(body.birthDate) : null,
      age: body.age ? parseInt(body.age) : null,
      phone: body.phone || null,
      email: body.email || null,
      primaryAddress: body.primaryAddress || null,
      city: body.city || null,
      province: body.province || null,
    },
    include: {
      clinic: true,
    },
  });

  return NextResponse.json(patient, { status: 201 });
}
