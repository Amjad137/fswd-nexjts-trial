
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
        className='sticky top-0 z-50 border-b border-purple-900 bg-[#29204A] shadow-md'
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
      <div className='flex justify-end'>
        <Link
          href='/books/create'
          className='rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700'
        >
          Create New Book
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

      {/* Explore Books Button */}
      <Link
        href='/books'
        className='mb-4 inline-block rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white shadow-md transition duration-300 ease-in-out hover:bg-blue-700'
      >
        Explore Our Book Collection
      </Link>

      {/* Book List */}
      <section
        id='books'
        className='space-y-8 rounded-2xl border border-purple-200 bg-white shadow-sm'
      >
        <div className='flex flex-col items-center justify-between'>
          <div className='mt-8 flex w-full justify-between gap-4'>
            <section className='w-full space-y-4 rounded-xl border border-gray-200 bg-white p-5'>
              <div className='flex flex-row items-center gap-10 rounded-xl bg-indigo-100 p-3'>
                <LibraryBig size={40} className='text-indigo-600' />

                <div>
                  <h2 className='flex flex-row items-center text-2xl font-extrabold text-indigo-900'>
                    Available Books
                  </h2>

                  <p className='flex flex-row items-center text-sm text-gray-500'>
                    Explore our collection of books
                  </p>
                </div>

                {!isLoading && !error && (
                  <span className='ml-auto shrink-0 text-sm text-gray-500'>
                    <button
                      type='button'
                      className='rounded-xl bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-800 transition-colors hover:bg-indigo-200'
                    >
                      {filteredBooks.length} Results
                    </button>
                  </span>
                )}
              </div>
            </section>
          </div>

          {isLoading ? (
            <UIState type='loading' message='Searching Books' />
          ) : error ? (
            <UIState type='error' message='error' />
          ) : filteredBooks.length === 0 ? (
            <UIState
              type='empty'
              message='No Books found, Try Another keyword'
            />
          ) : (
            <BookList Books={filteredBooks} />
          )}
        </div>
      </section>
    </main>
  );
}
