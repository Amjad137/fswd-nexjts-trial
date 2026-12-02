import BookCard from './card';

export default function BookList({ Books }) {
  return (
    <section className='flex flex-col w-full p-4'>
      <h2 className='text-3xl font-semibold mb-4'>Available Books</h2>
      <section className='flex flex-wrap gap-2 w-full justify-between'>
        {Books.map((book, index) => {
          return (
            <BookCard
              key={index}
              title={book.title}
              author={book.author}
              quantity={book.quantity}
              status={book.status}
            />
          );
        })}
      </section>
    </section>
  );
}
