


// src/components/BlogPostCard.js

import Image from 'next/image';
import { MoveRight } from 'lucide-react';

const BlogPostCard = ({ post }) => {
  return (
    <div className="relative mb-16">

      {/* Date badge ko nahi cheda gaya, yeh black background par acha lagega */}
      <div className="absolute top-8 right-4 lg:right-[-30rem] bg-white text-center px-4 py-2 rounded-lg shadow-lg z-10">
        <p className="text-3xl font-black text-gray-900">{post.date.day}</p>
        <p className="text-sm uppercase font-bold text-gray-600 tracking-wider">{post.date.month}</p>
      </div>

      <div className="relative mb-8 w-full overflow-hidden rounded-2xl aspect-[4/3]">
        <Image
          src={post.imageUrl}
          alt={post.title}
          fill
          className="object-cover"
        />
        
        <div className="absolute bottom-5 left-5 z-10">
          {/* <-- CATEGORY BADGE KA COLOR UPDATE KIYA GAYA HAI --> */}
          <span className="bg-white text-black text-sm font-semibold px-4 py-2 rounded-full">
            {post.category}
          </span>
        </div>
      </div>

      <div>
        {/* <-- TITLE KA COLOR WHITE KAR DIYA GAYA HAI --> */}
        <h2 className="text-4xl lg:text-5xl font-extrabold mb-3 uppercase tracking-wide">
          <a href="#" className="text-white hover:text-gray-300 transition-colors">{post.title}</a>
        </h2>

        {/* <-- AUTHOR/COMMENTS TEXT KA COLOR UPDATE KIYA GAYA HAI --> */}
        <div className="text-gray-400 text-sm mb-4">
          <span>by {post.author}</span>
          <span className="mx-2">/</span>
          <span>{post.comments} Comments</span>
        </div>

        {/* <-- "READ MORE" LINK KA COLOR WHITE KAR DIYA GAYA HAI --> */}
        <a href="#" className="text-white font-bold inline-flex items-center group/link">
          READ MORE
          <MoveRight className="ml-2 transition-transform duration-300 group-hover/link:translate-x-1" size={16} />
        </a>
      </div>
    </div>
  );
};

export default BlogPostCard;