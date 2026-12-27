'use client';

import Link from 'next/link';
import { BookOpen, Heart } from 'lucide-react';

export default function Navbar() {
  return (
    <header className='sticky top-0 z-50 mx-4 mt-0.5 rounded-full border border-purple-900 bg-[#29204A] shadow-md'>
      <div className='flex flex-col justify-between gap-4 px-5 py-4 sm:flex-row md:px-8'>
        <Link href='/' className='flex flex-row items-center gap-2 text-white'>
          <BookOpen size={24} />
          <span className='font-bold text-xl tracking-tight'>DevZee Library</span>
        </Link>

        <nav className='flex flex-row items-center gap-5 text-sm font-semibold'>
          <Link href='/' className='text-white hover:text-purple-200'>Home</Link>
          <Link href='/books' className='text-white hover:text-purple-200'>Books</Link>
          <Link href='/books/create' className='text-white hover:text-purple-200'>Add Book</Link>
          <Link href='/books' className='flex items-center gap-1 text-white hover:text-pink-300'>
            <Heart size={16} /> Favorites
          </Link>
        </nav>
      </div>
    </header>
  );
}