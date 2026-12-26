'use client';

import Link from 'next/link';
import AddBookForm from '@/components/books/add-book-form';
import { ArrowLeft, BookPlus } from 'lucide-react';
import Navbar from '@/components/books/nav-bar';

export default function CreateBookPage() {
  return (
    <main className='min-h-screen w-full space-y-8 bg-slate-50 px-5 py-5'>
      <Navbar />

      {/* Header */}
      <header className='mx-auto max-w-3xl'>
        <Link
          href='/books'
          className='mb-4 inline-flex items-center gap-2 text-sm font-medium text-cyan-700 hover:text-cyan-500'
        >
          <ArrowLeft size={16} />
          Back to Books
        </Link>

        <h3 className='text-lg font-medium text-cyan-700'>New Book</h3>
        <h1 className='text-5xl font-bold text-[#041E42]'>
          Add a <span className='text-cyan-500'>Book</span>
        </h1>
        <p className='mt-2 text-sm text-gray-500'>
          Fill in the details below to add a new book to our collection.
        </p>
      </header>

      {/* Form Card */}
      <section className='mx-auto max-w-3xl rounded-3xl border bg-white p-6 shadow-md md:p-8'>
        <div className='mb-6 flex items-center gap-3'>
          <div className='rounded-full bg-cyan-100 p-3 text-cyan-700'>
            <BookPlus size={24} />
          </div>
          <div>
            <h2 className='text-2xl font-semibold text-[#041E42]'>Book Details</h2>
            <p className='text-sm text-gray-500'>Title, author, category and more</p>
          </div>
        </div>

        <AddBookForm />
      </section>
    </main>
  );
}