import { type Item, itemsSchema } from "../schemas/item-schema";

/** Données de démonstration, validées au chargement du module. */
export const demoItems: Item[] = itemsSchema.parse([
  {
    id: "1",
    name: "Éléphant",
    description: "Le plus grand mammifère terrestre.",
    status: "active",
  },
  { id: "2", name: "Baleine", description: null, status: "active" },
  {
    id: "3",
    name: "Dodo",
    description: "Disparu depuis le XVIIe siècle.",
    status: "archived",
  },
  { id: "4", name: "Girafe", description: null, status: "active" },
  { id: "5", name: "Hibou", description: null, status: "active" },
  { id: "6", name: "Iguane", description: null, status: "active" },
  { id: "7", name: "Koala", description: null, status: "active" },
]);
