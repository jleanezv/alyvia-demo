import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL not set");

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  // Clean existing data
  await prisma.parsedFinancialSignal.deleteMany();
  await prisma.creditReport.deleteMany();
  await prisma.treatmentPlan.deleteMany();
  await prisma.consent.deleteMany();
  await prisma.patient.deleteMany();
  await prisma.user.deleteMany();
  await prisma.clinic.deleteMany();

  // Create clinic
  const clinic = await prisma.clinic.create({
    data: {
      id: "clinic-demo-001",
      name: "Dental Care Buenos Aires",
      country: "Argentina",
      city: "Buenos Aires",
      active: true,
    },
  });

  // Create user (sales rep)
  const user = await prisma.user.create({
    data: {
      id: "user-demo-001",
      clinicId: clinic.id,
      name: "María García",
      email: "maria.garcia@dentalcare.com.ar",
      role: "sales_rep",
      active: true,
    },
  });

  // Create Patient A - Low Risk
  const patientA = await prisma.patient.create({
    data: {
      id: "patient-demo-001",
      clinicId: clinic.id,
      firstName: "Juan Carlos",
      lastName: "Rodríguez",
      fullName: "Juan Carlos Rodríguez",
      dni: "28456789",
      cuilCuit: "20-28456789-4",
      gender: "M",
      birthDate: new Date("1980-03-15"),
      age: 45,
      phone: "+54 11 4567-8901",
      email: "jc.rodriguez@email.com",
      primaryAddress: "Av. Corrientes 1234, Piso 5",
      city: "Buenos Aires",
      province: "CABA",
    },
  });

  // Create Patient B - Medium Risk
  const patientB = await prisma.patient.create({
    data: {
      id: "patient-demo-002",
      clinicId: clinic.id,
      firstName: "Ana Lucía",
      lastName: "Fernández",
      fullName: "Ana Lucía Fernández",
      dni: "32876543",
      cuilCuit: "27-32876543-8",
      gender: "F",
      birthDate: new Date("1990-07-22"),
      age: 35,
      phone: "+54 11 9876-5432",
      email: "ana.fernandez@email.com",
      primaryAddress: "Calle Florida 567",
      city: "Buenos Aires",
      province: "CABA",
    },
  });

  // Create consents
  await prisma.consent.create({
    data: {
      patientId: patientA.id,
      consentType: "credit_check",
      status: "granted",
      consentText:
        "Autorizo a Dental Care Buenos Aires a consultar mi información crediticia a través de Veraz/Equifax Argentina con el fin de evaluar opciones de financiamiento para mi tratamiento dental.",
      grantedAt: new Date(),
      capturedByUserId: user.id,
    },
  });

  await prisma.consent.create({
    data: {
      patientId: patientB.id,
      consentType: "credit_check",
      status: "granted",
      consentText:
        "Autorizo a Dental Care Buenos Aires a consultar mi información crediticia a través de Veraz/Equifax Argentina con el fin de evaluar opciones de financiamiento para mi tratamiento dental.",
      grantedAt: new Date(),
      capturedByUserId: user.id,
    },
  });

  // Create treatment plans
  await prisma.treatmentPlan.create({
    data: {
      patientId: patientA.id,
      clinicId: clinic.id,
      treatmentType: "Implantes dentales",
      description: "Colocación de 2 implantes dentales con corona de porcelana",
      totalCostArs: 450000,
      upfrontPaymentArs: 90000,
      desiredMonthlyPaymentArs: 60000,
    },
  });

  await prisma.treatmentPlan.create({
    data: {
      patientId: patientB.id,
      clinicId: clinic.id,
      treatmentType: "Ortodoncia invisible",
      description: "Tratamiento de ortodoncia con alineadores invisibles - 18 meses",
      totalCostArs: 850000,
      upfrontPaymentArs: 170000,
      desiredMonthlyPaymentArs: 120000,
    },
  });

  // Create credit reports & parsed financial signals
  // Patient A - Low Risk
  const reportA = await prisma.creditReport.create({
    data: {
      id: "report-demo-001",
      patientId: patientA.id,
      providerName: "veraz",
      sourceType: "uploaded_pdf",
      pdfFilePath: "/reports/reporte-patient-a.pdf",
      reportDate: new Date(),
      parseStatus: "completed",
    },
  });

  await prisma.parsedFinancialSignal.create({
    data: {
      creditReportId: reportA.id,
      totalDebtArs: 80000,
      entityCount: 1,
      hasNegativeObservations: false,
      negativeObservationCount: 0,
      hasBouncedChecks: false,
      currentBcraStatus: "1 - Normal",
      riskLevel: "LOW",
      recommendedMaxInstallments: 6,
      recommendedDownPaymentPct: 20,
    },
  });

  // Patient B - Medium Risk
  const reportB = await prisma.creditReport.create({
    data: {
      id: "report-demo-002",
      patientId: patientB.id,
      providerName: "veraz",
      sourceType: "uploaded_pdf",
      pdfFilePath: "/reports/reporte-patient-b.pdf",
      reportDate: new Date(),
      parseStatus: "completed",
    },
  });

  await prisma.parsedFinancialSignal.create({
    data: {
      creditReportId: reportB.id,
      totalDebtArs: 250000,
      entityCount: 3,
      hasNegativeObservations: true,
      negativeObservationCount: 1,
      hasBouncedChecks: false,
      currentBcraStatus: "2 - Con seguimiento especial",
      riskLevel: "MEDIUM",
      recommendedMaxInstallments: 3,
      recommendedDownPaymentPct: 35,
    },
  });

  console.log("Seed data created successfully!");
  console.log(`  Clinic: ${clinic.name}`);
  console.log(`  User: ${user.name} (${user.email})`);
  console.log(`  Patient A: ${patientA.fullName} - Low Risk`);
  console.log(`  Patient B: ${patientB.fullName} - Medium Risk`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
