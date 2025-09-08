const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Crear jugador (asegúrate de que el equipo con id=1 exista)
  const jugador = await prisma.jugador.create({
    data: {
      nombre: "Carlos",
      edad: 22,
      equipoId: 1
    }
  });

  console.log("Jugador creado:", jugador);

  // Consultar jugadores con su equipo
  const jugadores = await prisma.jugador.findMany({
    include: { equipo: true }
  });
  console.log("Jugadores:", jugadores);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
