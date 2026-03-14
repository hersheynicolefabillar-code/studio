import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Header() {
  const logo = PlaceHolderImages.find(img => img.id === 'neu-logo');

  return (
    <div className="bg-primary text-primary-foreground">
      <div className="container mx-auto flex flex-col items-center space-y-4 py-6 text-center">
        {logo && (
          <Image
            src={logo.imageUrl}
            alt={logo.description}
            width={100}
            height={100}
            className="rounded-full border-[6px] border-white bg-white"
            data-ai-hint={logo.imageHint}
          />
        )}
        <div>
            <h1 className="text-3xl font-bold text-white md:text-4xl">
              New Era University Library
            </h1>
            <p className="text-md font-medium uppercase tracking-wider text-accent md:text-lg">
              Visitor Management System
            </p>
        </div>
      </div>
      <div className="h-1.5 bg-accent" />
    </div>
  );
}
