
'use client';
import { Plus } from 'lucide-react';
import React, { useState } from 'react';


export default function AddBookForm({ onAddBook }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [quantity, setQuantity] = useState('');
  const [category, setCategory] = useState('Programming');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim() || !author.trim()) {
      setError('Title and Author are required');
      return;
    }

    if (title.trim().length < 3) {
      setError('Title should be at least 3 letters');
      return;
    }

    onAddBook({
      title,
      author,
      quantity,
      category,
    });

    setTitle('');
    setAuthor('');
    setCategory('Programming');
    setQuantity('');
    setError('');
  }

  return (
    <form
      onSubmit={handleSubmit}
      className='space-y-4 rounded-xl border  border-gray-100 p-5'
      style={{ backgroundImage: "url('/assets/Addbooking-cover.jpg')" }}
    >
      <h2 className='text-xl font-bold text-blue-900'>Add a New Book</h2>

      <div className='my-4 border-b-2 border-indigo-200'></div>

        <p className='text-sm font-semibold text-blue-600'>
          Add a new book to your library.
        </p>

        <div className='grid gap-4 sm:grid-cols-2'>
          <div>
            <label className='text-sm font-semibold text-gray-900'>
              Book Title:
            </label>
            <label className='text-sm font-semibold text-gray-900'>
              Book Title:
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder='Enter book title'
              className='w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition-all duration-300 hover:border-blue-400 hover:shadow-lg'
            />
          </div>

          <div>
            <label className='text-sm font-semibold text-gray-900'>
              Author Name:
            </label>
            <label className='text-sm font-semibold text-gray-900'>
              Author Name:
            </label>
            <input
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder='Enter author name'
              className='w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition-all duration-300 hover:border-blue-400 hover:shadow-lg focus:border-blue-500'
            />
          </div>

          <div>
            <label className='text-sm font-semibold text-gray-900'>
              Quantity:
            </label>
            <label className='text-sm font-semibold text-gray-900'>
              Quantity:
            </label>
            <input
              value={quantity}
              type='number'
              min='0'
              onChange={(e) => setQuantity(e.target.value)}
              placeholder='Enter available quantity'
              className='w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition-all duration-300 hover:border-blue-400 hover:shadow-lg focus:border-blue-500'
            />
          </div>

          <div>
            <label className='text-sm font-semibold text-gray-900'>
              Select Category:
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className='w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition-all duration-300 hover:border-blue-400 hover:shadow-lg focus:border-blue-500'
            >
              <option value='Programming'>Programming</option>
              <option value='Self Development'>Self Development</option>
              <option value='Finance'>Finance</option>
              <option value='Education'>Education</option>
            </select>
          </div>
        </div>

        {error && <p className='text-sm text-red-600'>{error}</p>}
        <button
          type='submit'
          className='flex items-center  bg-cyan-700 text-white w-30 gap-1 rounded-2xl hover:cursor-pointer p-2 hover:bg-cyan-500 transition'
        >
          <Plus size={23} />
          Add Book
        </button>
        </form>
  );
}
