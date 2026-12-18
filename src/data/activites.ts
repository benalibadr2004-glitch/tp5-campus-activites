export type Categorie = "sport" | "culture" | "atelier" | "soiree";

export interface Activite {
  id: string;
  titre: string;
  categorie: Categorie;
  capacite: number;
  inscrits: number;
  description: string;
}

export const activites: Activite[] = [
  { id: "1", titre: "Tournoi de football", categorie: "sport", capacite: 20, inscrits: 12, description: "Tournoi inter-filières sur le terrain du campus." },
  { id: "2", titre: "Ciné-club: Dune", categorie: "culture", capacite: 40, inscrits: 35, description: "Projection suivie d'un débat animé par le club cinéma." },
  { id: "3", titre: "Atelier peinture", categorie: "atelier", capacite: 15, inscrits: 15, description: "Atelier d'initiation à la peinture acrylique." },
  { id: "4", titre: "Soirée jeux de société", categorie: "soiree", capacite: 30, inscrits: 10, description: "Soirée conviviale avec jeux de société et musique." },
  { id: "5", titre: "Atelier robotique", categorie: "atelier", capacite: 12, inscrits: 8, description: "Découverte d'Arduino et de la programmation." },
  { id: "6", titre: "Randonnée Atlas", categorie: "sport", capacite: 25, inscrits: 20, description: "Randonnée d'une journée dans le Haut Atlas." },
];

// Places restantes = capacite - inscrits
export function placesRestantes(a: Activite): number {
  return a.capacite - a.inscrits;
}

// Complet si placesRestantes == 0
export function estComplete(a: Activite): boolean {
  return placesRestantes(a) === 0;
}