import React, {use} from 'react';

import Bookcard from '../Ui/Bookcard';
const bookpromise = fetch('/booksData.json').then(res=>res.json())
const Allbooks = () => {
  const books = use(bookpromise);
  console.log(books, "Books");


  return (
    <div className='my-12 container mx-auto'>
      <h2 className='font-bold text-3xl text-center mb-9'>Books</h2>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mr-15 ml-15'>
         {
        books.map((book,ind) => {
          return (
            <Bookcard key={ind} book={book} />
          )
        })
      }
     </div>
      
    </div>
  );
};

export default Allbooks;