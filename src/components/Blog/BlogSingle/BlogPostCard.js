// // src/components/BlogPostCard.js

// import Image from 'next/image';
// import { MoveRight } from 'lucide-react';

// const BlogPostCard = ({ post }) => {
//   return (
//     <div className="relative mb-16">
//       {/* --- DATE BADGE (UPDATED) --- */}
//       {/* Isko thora aur left kar diya hai (right-0) */}
//       <div className="absolute top-0 right-0 bg-white text-center px-4 py-2 rounded-lg shadow-lg z-10">
//         <p className="text-3xl font-black text-gray-900">{post.date.day}</p>
//         <p className="text-sm uppercase font-bold text-gray-600 tracking-wider">{post.date.month}</p>
//       </div>

//       {/* --- IMAGE CONTAINER --- */}
//       <div className="relative mb-8 w-full overflow-hidden rounded-2xl aspect-[4/3]"> 
//         <Image
//           src={post.imageUrl}
//           alt={post.title}
//           fill
//           className="object-cover"
//         />
        
//         <div className="absolute bottom-5 left-5 z-10">
//           <span className="bg-black text-white text-sm font-semibold px-4 py-2 rounded-full">
//             {post.category}
//           </span>
//         </div>
//       </div>

//       {/* --- CONTENT SECTION --- */}
//       <div>
//         <h2 className="text-4xl lg:text-5xl font-extrabold mb-3 uppercase tracking-wide">
//           <a href="#" className="hover:text-gray-700 transition-colors">{post.title}</a>
//         </h2>
//         <div className="text-gray-500 text-sm mb-4">
//           <span>by {post.author}</span>
//           <span className="mx-2">/</span>
//           <span>{post.comments} Comments</span>
//         </div>
//         <p className="text-gray-600 leading-relaxed mb-6">
//           {post.excerpt}
//         </p>
//         <a href="#" className="font-bold inline-flex items-center group/link">
//           READ MORE
//           <MoveRight className="ml-2 transition-transform duration-300 group-hover/link:translate-x-1" size={16} />
//         </a>
//       </div>
//     </div>
//   );
// };

// export default BlogPostCard;









import Image from 'next/image';
// MoveRight icon ka import hata diya gaya hai kyunki ab uski zaroorat nahi
// import { MoveRight } from 'lucide-react';

const BlogPostCard = ({ post }) => {
  return (
    // Neeche ka margin kam kar diya gaya hai
    <div className="relative mb-8">
      {/* --- DATE BADGE --- */}
      <div className="absolute top-0 right-0 bg-white text-center px-4 py-2 rounded-lg shadow-lg z-10">
        <p className="text-3xl font-black text-gray-900">{post.date.day}</p>
        <p className="text-sm uppercase font-bold text-gray-600 tracking-wider">{post.date.month}</p>
      </div>

      {/* --- IMAGE CONTAINER --- */}
      <div className="relative mb-8 w-full overflow-hidden rounded-2xl aspect-[4/3]"> 
        <Image
          src={post.imageUrl}
          alt={post.title}
          fill
          className="object-cover"
        />
        
        <div className="absolute bottom-5 left-5 z-10">
          <span className="bg-black text-white text-sm font-semibold px-4 py-2 rounded-full">
            {post.category}
          </span>
        </div>
      </div>

      {/* --- CONTENT SECTION --- */}
      <div>
        <h2 className="text-4xl lg:text-5xl font-extrabold mb-3 uppercase tracking-wide">
          <a href="#" className="hover:text-gray-700 transition-colors">{post.title}</a>
        </h2>
        <div className="text-gray-500 text-sm mb-4">
          <span>by {post.author}</span>
          <span className="mx-2">/</span>
          <span>{post.comments} Comments</span>
        </div>
        {/* post.excerpt ko check kiya gaya hai, agar text ho to hi dikhaye */}
        {post.excerpt && (
            <p className="text-gray-600 leading-relaxed mb-6">
                {post.excerpt}
            </p>
        )}
        
        {/* "READ MORE" wala link yahan se hata diya gaya hai */}
      </div>
    </div>
  );
};

export default BlogPostCard;