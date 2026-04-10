import React from 'react';
import bookimg from "../../assets/hero_img.jpg"

const Banner = () => {
  return (
    <div className="hero bg-base-200 min-h-[70vh] rounded-2xl my-8 container mx-auto">
  <div className="hero-content flex-col lg:flex-row-reverse w-[80%] justify-between mx-auto">
    <img
      src={bookimg}
      className="max-w-sm rounded-lg shadow-2xl"
    />
    <div>
      <h1 className="text-5xl font-bold mb-5">Books to fresh up <br />your  bookshelf</h1>
      {/* <p className="py-6">
        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
        quasi. In deleniti eaque aut repudiandae et a id nisi.
      </p> */}
      <button className="btn btn-success">View The List</button>
    </div>
  </div>
</div>
  );
};

export default Banner;