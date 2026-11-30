import Image from "next/image";
import batiments from "@/src/app/data/batiments.json";

export default function BatimentPage() {

  return ( <>
  
    <div className="p-6">
       
      <h1 className="text-2xl font-bold mb-4">Liste des Ressources</h1>
      
      <div className="grid grid-cols-6 gap-4">
        {batiments.map((batiment, index) => (
          <div key={index} className="border p-4 rounded-md shadow-md">
            <Image
              src={batiment.picture}
              alt={batiment.name}
              width={100}
              height={100}
              className="mx-auto"
            />
            <h2 className="text-lg font-semibold text-center">{batiment.name}</h2>
            <h3 className="mt-2 font-medium">Nécessaire pour craft :</h3>
            <ul className="list-disc pl-5">
  {batiment.craft.map((item, i) => (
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
