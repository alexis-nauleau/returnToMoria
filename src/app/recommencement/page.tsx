"use client";

import { useState } from "react";
import Image from "next/image";
import materiaux from "@/src/app/data/recommencer.json";

// Affiche l'image, ou un carré "?" si le fichier n'existe pas encore dans /public
function ImageMateriau({ src, alt }: { src: string; alt: string }) {
    const [erreur, setErreur] = useState(false);

    if (erreur) {
        return (
            <div className="mx-auto w-[50px] h-[50px] flex items-center justify-center bg-gray-700 text-yellow-700 text-3xl rounded-md">
                ?
            </div>
        );
    }

    return (
        <Image
            src={src}
            alt={alt}
            width={50}
            height={50}
            className="mx-auto"
            onError={() => setErreur(true)}
        />
    );
}

export default function RecommencementPage() {
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Recommencement</h1>

            <ul className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-3">
                {materiaux.map((materiau) => (
                  <li
  key={materiau.nom}
  className="flex items-center justify-between px-3 py-2 mb-2 break-inside-avoid rounded-lg border border-gray-200 shadow-sm"
>
                        {/* Bloc gauche : image + nom */}
                        <div className="flex items-center gap-3">
                            <ImageMateriau src={materiau.picture} alt={materiau.nom} />
                            <span>{materiau.nom}</span>
                        </div>

                        {/* Bloc droit : quantité */}
                        <span className="flex items-center justify-center h-8 min-w-12 px-2 rounded-md bg-blue-600 text-white font-bold">
                            {materiau.quantite}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}