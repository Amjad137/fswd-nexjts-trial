/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { API_URL, Books } from '@/components/books/books';
import { ShipWheel } from 'lucide-react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
//import { Suspense } from 'react';

function BookPage() {
  const [book, setBook] = useState();
  const [error, setError] = useState('');

  const params = useParams();
  const bookId = params._id;

  // const book = Books.find((book) => book._id == bookId);

  const getBookById = async () => {
    try {
      const response = await fetch(`${API_URL}/books/${bookId}`, {
        method: 'GET',
      });

      if (!response.ok) {
        throw new Error('Fetching the book failed');
      }

      const data = await response.json();
      setBook(data);
    } catch (error) {
      setError(error.message);
    }
  };

  useEffect(() => {
    getBookById();
  }, []);

  if (!book) {
    return (
      <div className='min-h-screen bg-amber-50 flex items-center justify-center px-4'>
        <div className='bg-white border rounded-lg p-6 text-center'>
          <p className='text-2xl font-bold text-gray-800'>No Book Found</p>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-amber-50 px-4 py-10 flex justify-center items-start'>
      <div className='bg-white border border-amber-200 rounded-xl p-4 w-lg flex flex-col gap-4 items-center'>
        <h1 className='text-2xl font-bold text-gray-800'>Book Details</h1>
        <div className='w-48 overflow-hidden rounded-lg'>
          <Image
            src='/assets/book-cover.jpg'
            alt='book-cover'
            width={452}
            height={679}
          />
        </div>

        <div className='w-full flex flex-col'>
          <div className='flex justify-between gap-4 py-2 border-b border-amber-100'>
            <span className='font-semibold text-gray-500'>Title:</span>
            <span>{book.title}</span>
          </div>

          <div className='flex justify-between gap-4 py-2 border-b border-amber-100'>
            <span className='font-semibold text-gray-500'>Author:</span>
            <span>{book.author}</span>
          </div>

          <div className='flex justify-between gap-4 py-2 border-b border-amber-100'>
            <span className='font-semibold text-gray-500'>Quantity:</span>
            <span>{book.quantity}</span>
          </div>

          <div className='flex justify-between gap-4 py-2'>
            <span className='font-semibold text-gray-500'>Category:</span>
            <span>{book.category}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const Loading = () => {
  return (
    <div className='flex items-center justify-center w-screen h-screen animate-spin'>
      <ShipWheel size={24} />
    </div>
  );
};

export default function Page() {
  return (
    <Suspense fallback={<Loading />}>
      <BookPage />
    </Suspense>
  );
}
