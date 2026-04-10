import React from 'react';
import { FaRegStar } from 'react-icons/fa';
const Bookcard = ({book}) => {
  return (
   <div className="card bg-base-100 w-96 shadow-sm">
     <figure className='p-6'>
       <img
         src={book.image}
                   alt={book.bookName}
                 className='rounded-xl h-[250px]'/>
     </figure>
               <div className="card-body">
        <div className='flex items-center gap-2'>{book.tags.map((tag, ind) => (<div key={ind} className='badge text-green-500 bg-gray-100 font-bold text-md'>{tag}</div>))}</div>
       <h2 className="card-title text-2xl">
     {book.bookName}
         {/* <div className="badge badge-secondary">NEW</div> */}
       </h2>
                 <p className=''>by{book.author}</p>
       <div className="card-actions justify-between border-t border-dashed border-gray-300 pt-4">
                   <div className="font-semibold">{book.category}</div>
                   <div className="flex gap-2 items-center">{book.rating} <FaRegStar/></div>
       </div>
     </div>
   </div>
  );
};

export default Bookcard;