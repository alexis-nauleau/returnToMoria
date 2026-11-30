import Link from "next/link";

const Header = () => {

  return (
    <header className="bg-gray-900 text-custom-brown p-4">
      <nav className="flex  space-x-4 justify-between px-12">
        <Link href="/" className="hover:underline hover:opacity-80">Acceuil</Link>
        <Link href="/ressources" className="hover:underline hover:opacity-80">Ressources</Link>
        <Link href="/armes" className="hover:underline hover:opacity-80">Armes</Link>
        <Link href="/armures" className="hover:underline hover:opacity-80">Armures</Link>
        <Link href="/batiments" className="hover:underline hover:opacity-80">Bâtiments</Link>
        <Link href="/precieuse" className="hover:underline hover:opacity-80">Pierres précieuses</Link>
        <Link href="/objectifs" className="hover:underline hover:opacity-80">Objectifs (SPOIL) </Link>
        <Link href="/recommencement" className="hover:underline hover:opacity-80">Recommencer  </Link>
        
      </nav>
    </header>
  );
};

export default Header;