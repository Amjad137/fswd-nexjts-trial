import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function BookCard({
  id,
  title,
  author,
  quantity,
  category,
  isAvailable,
}) {
  const router = useRouter();

  return (
    <div className='border border-gray-400 rounded-2xl w-56 pb-2 overflow-hidden shadow-xl'>
      <Image
        src='/assets/book-cover.jpg'
        alt='book-cover'
        width={452}
        height={679}
      />
      <div className='mt-4 pl-2 pr-2'>
        <div className='flex gap-2'>
          <span className='font-bold text-gray-700'>Title:</span>
          <h3 className='truncate'>{title}</h3>
        </div>
        <div className='flex gap-2'>
          <span>Author:</span>
          <p className='truncate'>{author}</p>
        </div>
        <div className='mt-2'>
          <div className='flex items-cener justify-between gap-1'>
            <div className='flex items-center gap-1'>
              <span className='text-sm'>Status:</span>
              <p
                className={`text-[10px] font-bold whitespace-nowrap ${quantity > 0 ? 'text-green-500' : 'text-red-500'}`}
              >
                {' '}
                {quantity > 0 ? 'Available' : 'Out of Stock'}
              </p>
            </div>

            <button
              onClick={() => router.push(`/books/${id}`)}
              className='bg-blue-600 text-white px-2 py-1 rounded text-sm hover:bg-blue-700 transition'
            >
              View Details
            </button>
          </div>

          <div className='flex items-center gap-1 mt-2'>
            <span className='text-sm'>Quantity:</span>
            <p className='text-sm'>{quantity}</p>
          </div>
        </div>
        <div className='flex gap-2'>
          <span>Category:</span>
          <p>{category}</p>
        </div>
      </div>
      <div className='flex flex-col w-full items-center px-2 gap-2'>
        <button className='bg-violet-400 w-full p-2 rounded-lg text-white font-semibold shadow-lg hover:scale-105'>
          Borrow Now
        </button>
        <button className='bg-pink-600 w-full p-2 rounded-lg text-white font-semibold shadow-lg hover:scale-105'>
          Add to Favorites
        </button>
      </div>
    </div>
  );
}
