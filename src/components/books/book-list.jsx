import BookCard from './book-card';


export default function BookList({ Books, isLoading }) {
  if (isLoading) {
    return <p>Loading Books...</p>;
  }

  if (Books.length === 0) {
    return <p>No Books Found</p>;
  }

  return (
    <section className='flex flex-col items-center w-full p-4'>
      <h2 className='text-3xl font-semibold mb-4'>Available Books</h2>
      <section className='flex flex-wrap gap- w-full justify-between'>
        {Books.map((book, index) => {
          return (
            <BookCard
              key={book.id}
              id={book.id}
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
