const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Crear partido (asegúrate de que existan campeonatoId=1 y equipos con id=1 y id=2)
  const partido = await prisma.partido.create({
    data: {
      campeonatoId: 1,
      equipoLocalId: 1,
      equipoVisitanteId: 2,
      fecha: new Date("2025-09-12"),
      resultado: "2-1"
    }
  });

  console.log("Partido creado:", partido);

  // Consultar partidos con relaciones
  const partidos = await prisma.partido.findMany({
    include: { campeonato: true, equipoLocal: true, equipoVisitante: true }
  });
  console.log("Partidos:", partidos);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
