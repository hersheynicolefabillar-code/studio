import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Header() {
  const logo = PlaceHolderImages.find((img) => img.id === 'neu-logo');

  return (
    <header className="bg-primary text-primary-foreground">
      <div className="container mx-auto flex flex-col items-center space-y-4 py-6 text-center">
        {logo && (
          <Image
            src={logo.imageUrl}
            alt={logo.description}
            width={100}
            height={100}
            data-ai-hint={logo.imageHint}
            priority
          />
        )}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold md:text-4xl">
            New Era University Library
          </h1>
          <p className="text-lg font-semibold text-accent md:text-xl">
            VISITOR MANAGEMENT SYSTEM
          </p>
        </div>
      </div>
      <div className="h-2 bg-accent" />
    </header>
  );
}
