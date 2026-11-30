"use client";

import Image from "next/image";
import precieuse from "@/src/app/data/precieuse.json";

export default function PrecieusePage() {
  // Fonction pour déterminer l'article correct
  const getArticle = (location:string) => {
    const voyelles = ["a", "e", "i", "o", "u", "y"];
    return voyelles.includes(location[0].toLowerCase()) ? "de l'" : "du ";
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Liste des Ressources</h1>
      <div className="grid grid-cols-6 gap-4">
        {precieuse.map((ressource, index) => (
          <div key={index} className="border p-4 rounded-md shadow-md">
            <Image
              src={ressource.picture}
              alt={ressource.name}
              width={100}
              height={100}
              className="mx-auto"
            />
            <h2 className="text-lg font-semibold text-center">{ressource.name}</h2>
            <h3 className="mt-2 font-medium text-center">
              S'obtient en minant {getArticle(ressource.location)}
              {ressource.location}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}
