import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <Image
        src="/images/r.webp"
        alt="dragon"
        width={1300}
        height={1300}
        className="mx-auto"
      />
    </div>
  );
}