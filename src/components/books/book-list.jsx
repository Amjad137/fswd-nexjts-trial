import BookCard from './book-card';

export default function BookList({ Books, isLoading }) {
  if (isLoading) {
    return <p>Loading Books...</p>;
  }

  if (Books.length === 0) {
    return <p>No Books Found</p>;
  }

  return (
    <section className='flex flex-col w-full p-4'>
      {/* <h2 className='text-3xl font-semibold mb-4'>Available Books</h2> */}
      <section className='flex flex-wrap gap-2 w-full justify-between'>
        {Books.map((book, index) => {
          return (
            <BookCard
              key={book._id}
              id={book._id}
              title={book.title}
              author={book.author}
              quantity={book.quantity}
              category={book.category}
            />
          );
        })}
      </section>
    </section>
  );
}
