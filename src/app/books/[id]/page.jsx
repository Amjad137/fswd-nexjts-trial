'use client';
import { Books } from '@/components/books/books';
import { useParams } from 'next/navigation';
import { Suspense } from 'react';

export default function Page() {
  const params = useParams();
  const bookId = params.id;

  const matchedBook = Books.find((book) => book.id == bookId);

  if (!matchedBook) {
    return <div>No Book Found</div>;
  }

  return (
    <div className='flex flex-col gap-4'>
      <div className='flex gap-4'>
        <span>Title:</span>
        <span>{matchedBook.title}</span>
      </div>

      <div className='flex gap-4'>
        <span>Author:</span>
        <span>{matchedBook.author}</span>
      </div>

      <div className='flex gap-4'>
        <span>Quantity:</span>
        <span>{matchedBook.quantity}</span>
      </div>
      <div className='flex gap-4'>
        <span>Category:</span>
        <span>{matchedBook.category}</span>
      </div>
    </div>
  );
}
