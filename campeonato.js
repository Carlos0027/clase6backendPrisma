const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Crear campeonato
  const campeonato = await prisma.campeonato.create({
    data: {
      nombre: "Copa Prisma 2025",
      fechaInicio: new Date("2025-09-10"),
      fechaFin: new Date("2025-09-20")
    }
  });

  console.log("Campeonato creado:", campeonato);

  // Consultar campeonatos
  const campeonatos = await prisma.campeonato.findMany();
  console.log("Campeonatos:", campeonatos);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
