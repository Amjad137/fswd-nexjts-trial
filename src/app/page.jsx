'use client';

import AddBookForm from '@/components/books/add-book-form';
import BookList from '@/components/books/book-list';
import { Books } from '@/components/books/books';
import SearchForm from '@/components/books/search-form';
import UIState from '@/components/ui/ui-state';
import { useState } from 'react';
import Link from 'next/link';
import {BookOpen, ArrowRight, Heart} from 'lucide-react';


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
      book.title.toLocaleLowerCase().includes(keyword) ||
      book.author.toLocaleLowerCase().includes(keyword) ||
      book.category.toLocaleLowerCase().includes(keyword)
    );
  });

  const handleAddBook = (bookData) => {
    const newBookWithId = {
      id: Date.now(),
      ...bookData,id:Date.now(),
    };

    setBooks((previousBooks) => [...previousBooks, newBook]);
    setSuccess(`"${bookData.title}" added successfully`);
    setError('');
    setSearchValue('');
    setAppliedSearch('');
  };


  

  return (
    
    <main className='ml-64 max-w-5xl space-y-8 px-2 py-10'>
      {/* Header  */}
     
   <header id="home" className="stickly top-20 z-20 bg-white/95 backdrop-blur-md border-purle-100 shadow-sm">
      <div className="mx-w-2xl px-5 md:px-8 py-4 flex flex col sm:flex-row justify-between items-top gap-20">
        <Link href="/" className="text-indigo-600 hover:text-indigo-800">
           <BookOpen size={24} /> 
           <span className="text-sm font-extrabold tracking-tight">DevZee Library</span>
        </Link>

        <nav className="flex flex-row justify-end items-top gap-20 md:gap- text-sm font-semibold">
          <a href="#home" className="text-indigo-600 hover:text-indigo-800">Home</a>
           <a href="#books" className="text-gray-600 hover:text-indigo-600">
              Books
            </a>
            <a href="#add-book" className="text-gray-600 hover:text-indigo-600">
              Add Book
            </a>
            <a href="#books" className="flex items-top gap-1 text-gray-600 hover:text-pink-600">
              <Heart size={16} />
              Favorites
            </a>
          </nav>
        </div> 
      </header>
      
      {/* Welcome Section */}
<section className="w-full max-w-5xl mx-auto mt-8 mb-10 bg-gradient-to-r from-[#E9DEFF] via-[#F4EEFF] to-[#E5D9FF] rounded-2xl px-6 py-8 md:px-10">

  <h1 className="text-2xl font-extrabold tracking-tight text-indigo-900 mb-5">
    Welcome to our
    <span className=" text-indigo-600 ml-2">
      DevZee Library 😊
    </span>
  </h1>

  <p className="text-sm leading-6 text-gray-600">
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

      {/* Search */}
      <section className='space-y-4 rounded-xl border border-gray-200 bg-white p-5'>
        <h2 className='text-lg font-semibold'>Find your Books</h2>
      </section>

      <SearchForm
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        onSearch={handleSearch}
        onClear={handleClear}
      />

      {/* Add Book */}
      <section className='space-y-4'>
        {success && <UIState type='success' message={success} />}
        <AddBookForm onAddBook={handleAddBook} />
      </section>

      {/* Button with next.js */}
      <Link href="/books" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transistion duraion-300 ease-in-out shadow-md">
          Explore Our Book Collection
          
      </Link>
      

      
 

      {/* Book List */}
      <section className='space-y-5'>
        <div className='flex flex-col items-center justify-between'>
          <div className='flex gap-4 items-center w-full justify-between mt-12'>
            <h2 className='text-xl font-semibold'>Available Books</h2>

            {!isLoading && !error && (
              <span className='text-sm text-gray-500'>
                {filteredBooks.length} results
              </span>
            )}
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
