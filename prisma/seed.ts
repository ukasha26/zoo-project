import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌿 Seeding AeroZoo database...");

  // Create Zones
  const zones = await Promise.all([
    prisma.zone.upsert({ where: { code: "A" }, update: {}, create: { code: "A", name: "Marine Excellence", description: "Walk-through shark tunnels and deep-sea aquariums", capacity: 500 } }),
    prisma.zone.upsert({ where: { code: "B" }, update: {}, create: { code: "B", name: "Open Safari Zone", description: "40-acre cage-free safari experience", capacity: 300 } }),
    prisma.zone.upsert({ where: { code: "C" }, update: {}, create: { code: "C", name: "Himalayan Heights", description: "Snow leopards and mountain fauna", capacity: 200 } }),
    prisma.zone.upsert({ where: { code: "D" }, update: {}, create: { code: "D", name: "Rare & Color Morph Zone", description: "Albino, leucistic and melanistic animals", capacity: 200 } }),
    prisma.zone.upsert({ where: { code: "E" }, update: {}, create: { code: "E", name: "Night Creatures Zone", description: "Nocturnal animals in reversed light habitat", capacity: 150 } }),
    prisma.zone.upsert({ where: { code: "F" }, update: {}, create: { code: "F", name: "Wetlands & Reptiles", description: "Gharials, pythons and aquatic birds", capacity: 250 } }),
  ]);

  const zoneMap = Object.fromEntries(zones.map((z) => [z.code, z.id]));

  // Seed Animals
  const animals = [
    { name: "Snow Leopard", scientificName: "Panthera uncia", speciesClass: "Mammal", conservationStatus: "VU", zoneCode: "C", habitatDesc: "High-altitude rocky terrain of Central Asia", diet: "Carnivore — blue sheep, ibex", lifespanYears: 15, weightKg: 45, originRegion: "Central Asia / Himalayas", dietSchedule: { morning: "10:30", evening: "16:00" }, isFeatured: true },
    { name: "Sand Tiger Shark", scientificName: "Carcharias taurus", speciesClass: "Fish", conservationStatus: "VU", zoneCode: "A", habitatDesc: "Coastal waters and continental shelves", diet: "Carnivore — fish, rays, squid", lifespanYears: 35, weightKg: 159, originRegion: "Global coastal waters", dietSchedule: { morning: "11:00", afternoon: "15:00" }, isFeatured: true },
    { name: "Javan Rhino", scientificName: "Rhinoceros sondaicus", speciesClass: "Mammal", conservationStatus: "CR", zoneCode: "D", habitatDesc: "Dense tropical rainforest", diet: "Herbivore — leaves, shoots, fruit", lifespanYears: 40, weightKg: 2300, originRegion: "Southeast Asia (Java)", dietSchedule: { morning: "09:30", evening: "17:00" }, isFeatured: true },
    { name: "Sunda Pangolin", scientificName: "Manis javanica", speciesClass: "Mammal", conservationStatus: "CR", zoneCode: "E", habitatDesc: "Tropical forests and grasslands", diet: "Insectivore — ants and termites", lifespanYears: 20, weightKg: 10, originRegion: "Southeast Asia", dietSchedule: { night: "20:00" }, isFeatured: true, colorMorph: false },
    { name: "Asiatic Lion", scientificName: "Panthera leo persica", speciesClass: "Mammal", conservationStatus: "EN", zoneCode: "B", habitatDesc: "Dry savanna and thorn forest", diet: "Carnivore — deer, antelope, buffalo", lifespanYears: 18, weightKg: 190, originRegion: "Gir Forest, India", dietSchedule: { morning: "10:00", evening: "17:30" }, isFeatured: true },
    { name: "Gharial", scientificName: "Gavialis gangeticus", speciesClass: "Reptile", conservationStatus: "CR", zoneCode: "F", habitatDesc: "Large, fast-flowing rivers", diet: "Carnivore — fish", lifespanYears: 60, weightKg: 250, originRegion: "Indian Subcontinent", dietSchedule: { morning: "09:00", evening: "16:00" }, isFeatured: true },
    { name: "Irrawaddy Dolphin", scientificName: "Orcaella brevirostris", speciesClass: "Mammal", conservationStatus: "EN", zoneCode: "A", habitatDesc: "Coastal and riverine habitats", diet: "Carnivore — fish and cephalopods", lifespanYears: 30, weightKg: 130, originRegion: "Southeast Asia / Bay of Bengal", dietSchedule: { morning: "10:00", afternoon: "14:00" }, isFeatured: true },
    { name: "Red Panda", scientificName: "Ailurus fulgens", speciesClass: "Mammal", conservationStatus: "EN", zoneCode: "C", habitatDesc: "Temperate forest with bamboo", diet: "Omnivore — bamboo, berries, insects", lifespanYears: 14, weightKg: 6, originRegion: "Eastern Himalayas / Southwest China", dietSchedule: { morning: "08:30", evening: "16:30" }, isFeatured: false },
    { name: "Albino Reticulated Python", scientificName: "Malayopython reticulatus", speciesClass: "Reptile", conservationStatus: "LC", zoneCode: "D", habitatDesc: "Tropical rainforests and grasslands", diet: "Carnivore — mammals, birds", lifespanYears: 25, weightKg: 80, originRegion: "Southeast Asia", colorMorph: true, isFeatured: false },
    { name: "Fishing Cat", scientificName: "Prionailurus viverrinus", speciesClass: "Mammal", conservationStatus: "VU", zoneCode: "F", habitatDesc: "Wetlands, mangroves, rivers", diet: "Carnivore — fish, frogs, birds", lifespanYears: 12, weightKg: 12, originRegion: "South and Southeast Asia", isFeatured: false },
  ];

  for (const a of animals) {
    const { zoneCode, ...data } = a;
    await prisma.animal.upsert({
      where: { id: (await prisma.animal.findFirst({ where: { name: a.name } }))?.id ?? "new" },
      update: {},
      create: { ...data, zoneId: zoneMap[zoneCode] },
    });
  }

  // Create demo admin account
  const adminHash = await bcrypt.hash("aerozoo2025", 12);
  const adminCard = await prisma.scanCard.upsert({
    where: { cardNumber: "AZP-ADMIN1" },
    update: {},
    create: { cardNumber: "AZP-ADMIN1", membershipType: "annual", balancePkr: 99999 },
  });

  await prisma.visitor.upsert({
    where: { email: "admin@aerozoo.pk" },
    update: {},
    create: {
      fullName: "AeroZoo Admin",
      email: "admin@aerozoo.pk",
      passwordHash: adminHash,
      role: "admin",
      scanCardId: adminCard.id,
    },
  });

  console.log("✅ Database seeded successfully!");
  console.log("🔑 Admin login: admin@aerozoo.pk / aerozoo2025");
}

main().catch(console.error).finally(() => prisma.$disconnect());
