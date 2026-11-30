import { Step } from "@/src/lib/types";

export const gameSteps: Step[] = [
  { title: "Réparez le monte-charge pour descendre dans les abysses",description:"15 Diamants noirs, 20 bois elfiques, 30 fibres naturelles" },
  { title: "Réparez la Grande pompe hydraulique pour libérer une grande forge" },
  { title: "Chantez près de la bibliothèque pour débloquer un nouvel outil" },
  { title: "Réparez le grand escalier pour accéder à la suite de l'histoire" },
  { title: "Battre le roi troll" },
  { title: "Réparez le pont de Khazad-dum" },
  { 
    title: "Forgez la hache de Durin",
    description: "Trouvez les 5 fragments dissimulés dans le monde. Vous pourrez avoir des indices grâce aux coffres que vous trouverez dans les bastions."
  },
  { title: "Ouvrir la grande route de Durin" },
  { title: "Forgez la lance en Mithril Shaz'akhnaman" },
  { 
    title: "Tuez le Dragon pour récupérer le marteau en diamant pur",
    substeps: [
      "Survivez au premier assaut des hordes",
      "Suivez le dragon puis tuez ses enfants dragons",
      "Tuez le boss"
    ]
  }
];

export const completionTasks: Step[] = [
  { title: "Reconstruisez les statues pour débloquer des nouvelles recettes" },
  { title: "Complétez les statuettes des familles déchues pour débloquer des nouvelles recettes" },
  { title: "Récupérez les 5 fragments de la Hache de Durin pour pouvoir accéder à l'étape finale" },
  { title: "Reconstruisez les monuments de la lignée de Durin pour faire fuir l'ombre" },
  { title: "Détruisez tous les camps orques pour obtenir des clés" },
  { title: "Déverrouillez les grandes forges pour débloquer de nouvelles recettes" },
  { title: "Complétez les pages de journal pour débloquer les recettes de bières" }
];