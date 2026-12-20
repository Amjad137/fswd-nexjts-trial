'use client';
import { Books } from '@/components/books/books';
import Image from 'next/image';
import { useParams } from 'next/navigation';
//import { Suspense } from 'react';

export default function Page() {
  const params = useParams();
  const bookId = params.id;

  const matchedBook = Books.find((book) => book.id == bookId);

  if (!matchedBook) {
    return (
    <div className='min-h-screen bg-amber-50 flex items-center justify-center px-4'>
      <div className='bg-white border rounded-lg p-6 text-center'>
        <p className='text-2xl font-bold text-gray-800'>No Book Found</p>
      </div>
   </div>
    )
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
              <span>{matchedBook.title}</span>
            </div>

            <div className='flex justify-between gap-4 py-2 border-b border-amber-100'>
              <span className='font-semibold text-gray-500'>Author:</span>
              <span>{matchedBook.author}</span>
            </div>

            <div className='flex justify-between gap-4 py-2 border-b border-amber-100'>
              <span className='font-semibold text-gray-500'>Quantity:</span>
              <span>{matchedBook.quantity}</span>
            </div>
            
            <div className='flex justify-between gap-4 py-2'>
              <span className='font-semibold text-gray-500'>Category:</span>
              <span>{matchedBook.category}</span>
            </div>
         </div>  
         
     </div>
    </div>
  );
}
