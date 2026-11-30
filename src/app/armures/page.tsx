"use client";

import { useState } from "react";
import Image from "next/image";
import armures from "@/src/app/data/armures.json";
import SearchBar from "@/src/app/components/SearchBar";



export default function armurePage() {
  const [filterType, setFilterType] = useState<string>("");

  // Filtrer 
  const filteredweapons = filterType
    ? armures.filter((ressource) => ressource.type === filterType)
    : armures;

  // Récupérer tous les types uniques
  const types = Array.from(new Set(armures.map((ressource) => ressource.type)));

  // Fonction pour mettre à jour le type sélectionné
  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilterType(e.target.value);
  };

  return (<>
    <SearchBar types={types} selectedType={filterType} onChange={handleFilterChange} />
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4">Liste des Ressources</h1>

      <div className="grid grid-cols-6 gap-4">
        {filteredweapons.map((ressource, index) => (
          <div key={index} className="border p-4 rounded-md shadow-md">
            <div className="relative w-[100px] h-[100px] mx-auto mb-4">
            <Image
              src={ressource.picture}
              alt={ressource.name}
              fill
              className="object-contain mx-auto"
              sizes="100px"
          
            />
            </div>
            <h2 className="text-lg font-semibold text-center">{ressource.name}</h2>
            {ressource.craft && ressource.craft.length > 0 && (
              <h3 className="mt-2 font-medium">Nécessaire pour craft :</h3>
            )}
            <ul className="list-disc pl-5">
              {ressource.craft.map((item, i) => (
                <li key={i} className="flex items-center space-x-2">
                  <span>{item.quantity}x {item.name}</span>
                  {item.photo && (
                    <Image
                      src={item.photo}
                      alt={item.name}
                      width={30}
                      height={30}
                      className="mx-auto"
                    />
                  )}
                </li>
              ))}
            </ul>

          </div>
        ))}
      </div>
    </div>
  </>
  );
}
