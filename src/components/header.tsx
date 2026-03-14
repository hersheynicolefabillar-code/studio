import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Header() {
  return (
    <header className="bg-primary text-primary-foreground">
      <div className="container mx-auto flex h-16 items-center justify-center">
        <h1 className="text-xl font-bold text-white md:text-2xl">
          NEU Library Visitor Management System
        </h1>
      </div>
    </header>
  );
}
