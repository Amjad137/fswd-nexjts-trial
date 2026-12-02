'use client';

import { Books } from '@/components/books/books';
import BookList from '@/components/books/list';
import Header from '@/components/header';
import { useState } from 'react';

export default function App() {
  const [searchKey, setSearchKey] = useState('');

  const filteredBooks = Books.filter((book) =>
    book.title.toLowerCase().includes(searchKey.toLowerCase()),
  );

  return (
    <div className='flex flex-col justify-between items-center gap-4'>
      <Header searchKey={searchKey} onSearchChange={setSearchKey} />

      <BookList Books={filteredBooks} />
    </div>
  );
}
