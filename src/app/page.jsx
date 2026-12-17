
'use client';

import Link from 'next/link';
import AddBookForm from '@/components/books/add-book-form';
import BookList from '@/components/books/book-list';
import { Books } from '@/components/books/books';
import SearchForm from '@/components/books/search-form';
import UIState from '@/components/ui/ui-state';
import { useState } from 'react';
import {
  BookOpen,
  Heart,
  BookSearch,
  LibraryBig,
  Search,
} from 'lucide-react';

export default function App() {
  const [books, setBooks] = useState(Books);
  const [searchValue, setSearchValue] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSearch = () => {
    setIsLoading(true);
    setError('');
    setSuccess('');

    setTimeout(() => {
      const keyword = searchValue.trim();
      setAppliedSearch(keyword);
      setIsLoading(false);
    }, 3000);
  };

  const handleClear = () => {
    setIsLoading(false);
    setSearchValue('');
    setAppliedSearch('');
    setError('');
    setSuccess('');
  };

  const filteredBooks = books.filter((book) => {
    const keyword = appliedSearch.toLowerCase();

    return (
      book.title.toLowerCase().includes(keyword) ||
      book.author.toLowerCase().includes(keyword) ||
      book.category.toLowerCase().includes(keyword)
    );
  });

  const handleAddBook = (bookData) => {
    const newBook = {
      id: Date.now(),
      ...bookData,
    };

    setBooks((previousBooks) => [...previousBooks, newBook]);
    setSuccess(`"${bookData.title}" added successfully`);
    setError('');
    setSearchValue('');
    setAppliedSearch('');
  };

  return (
    <main className='w-full space-y-8 px-5 py-5'>

      {/* Header */}
      <header
        id='home'
        className='sticky top-0 z-50 mx-4 mt-0.5 rounded-full border border-purple-900 bg-[#29204A] shadow-md'
      >
        <div className='flex flex-col justify-between gap-4 px-5 py-4 sm:flex-row md:px-8'>
          <Link
            href='/'
            className='flex flex-row items-center gap-2 text-white'
          >
            <BookOpen size={24} />
            <span className='font-bold text-xl tracking-tight'>
              DevZee Library
            </span>
          </Link>

          <nav className='flex flex-row items-center gap-5 text-sm font-semibold'>
            <a href='#home' className='text-white hover:text-purple-200'>
              Home
            </a>

            <a href='#books' className='text-white hover:text-purple-200'>
              Books
            </a>

            <a href='#add-book' className='text-white hover:text-purple-200'>
              Add Book
            </a>

            <a href='#books' className='flex items-center gap-1 text-white hover:text-pink-300'>
              <Heart size={16} />
              Favorites
            </a>
          </nav>
        </div>
      </header>

      {/* Welcome Section */}
      <section
        className="w-auto rounded-2xl bg-cover bg-center px-3 py-4 md:px-12 md:py-20 gap-5"
        style={{
          backgroundImage: "url('/assets/home-bg.jpeg')",
        }}
      >
        <h1 className="mb-5 text-3xl font-bold tracking-tight text-white md:text-3xl">

          <span className='text-shadow-sky-100 text-5xl'>Discover.</span>
          <span className='text-yellow-300 text-5xl'> Read. </span>

          <span className="text-shadow-sky-100 text-5xl">
            Grow.
          </span>

        </h1>

        <p className="font-medium leading-8 text-slate-200 md:text-base pb-15">

          DevZee Library is a modern online library platform designed
          to make learning and <br></br> accessing knowledge easier and more
          convenient. It provides users with a wide <br></br> collection of
          digital books, educational resources, programming materials,
          and <br></br>study guides across various subjects. With a
          user-friendly interface and easy <br></br> navigation, users can
          quickly explore, search, and access learning materials <br></br>
          anytime and anywhere. DevZee Library aims to encourage
          self-learning,<br></br> support students and developers, and create
          a digital space where knowledge and <br></br> technology come
          together.

        </p>
        <div className='flex gap-3 pb-1 pt-1'>
        <button className='flex items-center gap-2 bg-blue-500 text-white font-sm px-4 py-3 rounded-3xl hover:bg-cyan-500 transition p-0.1'>
          <Search size={20} />
          Find Books
        </button>
        <Link
          href="/books"
          className="rounded-3xl bg-blue-500 px-4 py-3 text-base text-white shadow-md transition hover:bg-cyan-500 "
        >
          Explore Our Book Collection
        </Link>
        </div>
      </section>

      {/* Search */}
      <section className='mb-4 flex gap-4'>
        <div className='flex flex-1 items-center rounded-full border bg-white px-5'>
          <Search size={20} className='text-gray-500 ' />

          <input
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder='Search by title, author, or category...'
            className='w-full border-none p-2 outline-none'
          />
        </div>

        <button
          onClick={handleSearch}
          className='rounded-full bg-blue-500 px-5 text-white hover:bg-cyan-500 transition'
        >
          Search
        </button>

        <button
          onClick={handleClear}
          className='rounded-full bg-blue-500 px-5 text-white hover:bg-cyan-500 transition'
        >
          Clear
        </button>
        <button>
          <Link
          href="/books/create"
          className="rounded-full bg-blue-500 px-6 py-3 text-base font-bold text-white shadow-md transition hover:bg-cyan-500"
        >
          Create New Book
        </Link>
        </button>

        
      </section>

      {/* Add Book */}
      <section id='add-book' className='space-y-4'>
        {success && <UIState type='success' message={success} />}
        <AddBookForm onAddBook={handleAddBook} />
      </section>
    </main>
  );
}
