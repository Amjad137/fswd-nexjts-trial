'use client';

import { useRouter } from 'next/navigation';
import AddBookForm from '@/components/books/add-book-form';

export default function CreateBookPage() {
  const router = useRouter();

  return (
    <div>
      <h1>Create New Book</h1>

      <AddBookForm
        onAddBook={(bookData) => {
          console.log(bookData);
        }}
      />

      <button onClick={() => router.push('/')}>
        Back to Home
      </button>
    </div>
  );
}