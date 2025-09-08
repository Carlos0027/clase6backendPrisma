const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Crear equipo
  const equipo = await prisma.equipo.create({
    data: {
      nombre: "Leones",
      ciudad: "Popayán"
    }
  });

  console.log("Equipo creado:", equipo);

  // Consultar equipos
  const equipos = await prisma.equipo.findMany();
  console.log("Equipos:", equipos);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
