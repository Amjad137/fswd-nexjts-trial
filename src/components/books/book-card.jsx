'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Eye, Heart, BookOpen } from 'lucide-react';

export default function BookCard({ id, title, author, quantity, category }) {
  const router = useRouter();

  return (
    <div className='flex items-center bg-white rounded-2xl border border-gray-200 shadow-md p-3 w-full max-w-[430px] hover:shadow-lg transition'>
      <div className='flex gap-1'>
        {/* Book Cover */}
        <Image
          src='/assets/book-cover.jpg'
          alt={title}
          width={120}
          height={150}
          className='rounded-xl object-cover flex-shrink-1'
        />

        {/* Right Content */}
        <div className='flex flex-col flex-1'>
          {/* Top Section */}
          <div className='flex justify-between items-start'>
            <h2 className='text-2xl font-semibold text-gray-900 line-clamp-1 '>
              {title}
            </h2>

            <span
              className={`px-3 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
                quantity > 0
                  ? 'bg-green-100 text-green-600'
                  : 'bg-red-100 text-red-600'
              }`}
            >
              ● {quantity > 0 ? 'Available' : 'Out of Stock'}
            </span>
          </div>

          {/* Book Details */}
          <div className='mt-3 space-y-1 text-lg'>
            <p>
              <span className='font-semibold'>Author:</span> {author}
            </p>

            <p>
              <span className='font-semibold'>Category:</span> {category}
            </p>

            <p>
              <span className='font-semibold'>Quantity:</span> {quantity}
            </p>
          </div>

          {/* Buttons */}
          <div className='flex items-center gap-3 mt-4'>
            <button
              onClick={() => router.push(`/books/${id}`)}
              className='flex items-center gap-0.5 bg-mauve-700 text-white text-sm px-4 py-1 rounded-xl hover:bg-blue-900 transition'
            >
              <Eye size={25} />
              <span>View Details</span>
            </button>

            <button className='flex items-center gap-0.5 bg-cyan-700 text-white font-sm px-4 py-0.3 rounded-xl hover:bg-cyan-600 transition p-0.1'>
              <BookOpen size={25} />
              <span>Borrow Now</span>
            </button>

            <button className='w-11 h-11 flex items-center justify-center border rounded-xl text-gray-250 hover:bg-gray-400 transition'>
              <Heart size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
