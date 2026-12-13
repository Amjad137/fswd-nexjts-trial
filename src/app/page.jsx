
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
    <main className='ml-64 max-w-5xl space-y-8 px-2 py-10'>

      {/* Header */}
      <header
        id='home'
        className='sticky top-0 z-50 mx-4 mt-4 rounded-full border border-purple-900 bg-[#29204A] shadow-md'
      >
        <div className='flex flex-col justify-between gap-4 px-5 py-4 sm:flex-row md:px-8'>
          <Link
            href='/'
            className='flex flex-row items-center gap-2 text-white'
          >
            <BookOpen size={24} />
            <span className='text-sm font-extrabold tracking-tight'>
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
        className='mx-auto mb-10 mt-8 w-full max-w-5xl rounded-2xl bg-cover bg-center px-6 py-10 md:px-10 md:py-14'
        style={{ backgroundImage: "url('/assets/library-bg.jfif')" }}
      >
        <h1 className='mb-5 text-2xl font-extrabold tracking-tight text-indigo-900'>
          Welcome to our
          <span className='ml-2 text-indigo-600'>
            DevZee Library 😊
          </span>
        </h1>

        <p className='text-sm leading-6 text-gray-600'>
          DevZee Library is a modern online library platform designed to make
          learning and accessing knowledge easier and more convenient.
          It provides users with a wide collection of digital books,
          educational resources, programming materials, and study guides
          across various subjects. With a user-friendly interface and easy
          navigation, users can quickly explore, search, and access learning
          materials anytime and anywhere. DevZee Library aims to encourage
          self-learning, support students and developers, and create a digital
          space where knowledge and technology come together.
        </p>
      </section>

      {/* Create New Book Button */}
      <div className='flex flex-row items-center justify-between gap-4'>
        <Link
          href='/books/create'
          className='rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white shadow-md hover:bg-blue-700'
        >
          Create New Book
        </Link>

        <Link
          href='/books'
          className='rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white shadow-md hover:bg-blue-700'
        >
          Explore Our Book Collection
        </Link>
      </div>

      {/* Search */}
      <section className='space-y-4 rounded-xl border border-gray-200 bg-white p-5'>
        <div className='flex flex-row items-center gap-10 rounded-xl bg-indigo-100 p-3'>
          <BookSearch size={25} className='text-indigo-600' />

          <h2 className='text-xl font-extrabold text-indigo-900'>
            Find Your Book
          </h2>
        </div>
      </section>

      <SearchForm
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        onSearch={handleSearch}
        onClear={handleClear}
      />

      {/* Add Book */}
      <section id='add-book' className='space-y-4'>
        {success && <UIState type='success' message={success} />}
        <AddBookForm onAddBook={handleAddBook} />
      </section>
    </main>
  );
}
