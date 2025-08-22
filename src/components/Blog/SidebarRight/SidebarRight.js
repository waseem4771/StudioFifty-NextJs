// import BlogPostCard from './BlogPostCard';
// import CategoriesWidget from './CategoriesWidget';
// import TagsWidget from './TagsWidget';
// import Pagination from './Pagination';
// import AboutAuthorWidget from './AboutAuthorWidget';

// const posts = [
//   {
//     title: "ARTFUL CREATIONS",
//     author: "Olivia Jordan",
//     comments: 0,
//     excerpt: "Curabitur placerat, nunc nec eleifend tincidunt, nibh nulla dictum turpis, vitae vulputate magna orci sed ex. Donec eleifend scelerisque leo nec eleifend. Vivamus volutpat dolor et velit fermentum aliquam. Sed sagittis felis vitae dictum aliquam. In hac habitasse platea dictumst. [...]",
//     imageUrl: "/images/thumbnail/thumbnail3.jpg",
//     date: { day: '25', month: 'NOV' },
//     category: "Visuals",
//   },
//   {
//     title: "DESIGN SPOTLIGHT",
//     author: "Olivia Jordan",
//     comments: 0,
//     excerpt: "Curabitur placerat, nunc nec eleifend tincidunt, nibh nulla dictum turpis, vitae vulputate magna orci sed ex. Donec eleifend scelerisque leo nec eleifend. Vivamus volutpat dolor et velit fermentum aliquam. Sed sagittis felis vitae dictum aliquam. In hac habitasse platea dictumst. [...]",
//     imageUrl: "/images/thumbnail/thumbnail4.jpg",
//     date: { day: '24', month: 'NOV' },
//     category: "Artworks",
//   },
//   { 
//     title: "LIFESTYLE GEMS",
//     author: "David Lee",
//     comments: 3,
//     excerpt: "Curabitur placerat, nunc nec eleifend tincidunt, nibh nulla dictum turpis, vitae vulputate magna orci sed ex. Donec eleifend scelerisque leo nec eleifend. Vivamus volutpat dolor et velit fermentum aliquam. Sed sagittis felis vitae dictum aliquam. In hac habitasse platea dictumst. [...]",
//     imageUrl: "/images/thumbnail/thumbnail5.jpg",
//     date: { day: '23', month: 'NOV' },
//     category: "Insights",
//   },
//   { 
//     title: "CURIOUS FINDS",
//     author: "Sarah Chen",
//     comments: 5,
//     excerpt: "Curabitur placerat, nunc nec eleifend tincidunt, nibh nulla dictum turpis, vitae vulputate magna orci sed ex. Donec eleifend scelerisque leo nec eleifend. Vivamus volutpat dolor et velit fermentum aliquam. Sed sagittis felis vitae dictum aliquam. In hac habitasse platea dictumst. [...]",
//     imageUrl: "/images/thumbnail/thumbnail8.jpg",
//     date: { day: '22', month: 'NOV' },
//     category: "Inspiration",
//   },
// ];


// export default function SidebarRight() {
//   return (
//     <div className="bg-[#f8f8f8] min-h-screen">
//       <div className="container mx-auto px-4 sm-px-6 lg:px-8 pt-6 pb-16 lg:pt-10 lg:pb-24">
        
//         <div className="text-right text-gray-500 mb-8">
//           <span>Home</span>
//           <span className="mx-2">/</span>
//           <span className="text-black font-medium">Blog</span>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-x-16">
          
//           <main className="lg:col-span-2">
//             {posts.map((post, index) => (
//               <BlogPostCard key={index} post={post} />
//             ))}
//             <Pagination />
//           </main>

//           <aside className="mt-16 lg:mt-0 lg:pl-8">
//             <CategoriesWidget />
//             <TagsWidget />
//             <AboutAuthorWidget />
//           </aside>

//         </div>
//       </div>
//     </div>
//   );
// }



// src/app/blog/page.js

import Image from 'next/image'; // Image component ko import karna zaroori hai
import BlogPostCard from './BlogPostCard';
import CategoriesWidget from './CategoriesWidget';
import TagsWidget from './TagsWidget';
import Pagination from './Pagination';
import AboutAuthorWidget from './AboutAuthorWidget';

const posts = [
  // ...aapka posts ka data yahan hai...
  {
    title: "ARTFUL CREATIONS",
    author: "Olivia Jordan",
    comments: 0,
    excerpt: "Curabitur placerat, nunc nec eleifend tincidunt, nibh nulla dictum turpis, vitae vulputate magna orci sed ex. Donec eleifend scelerisque leo nec eleifend. Vivamus volutpat dolor et velit fermentum aliquam. Sed sagittis felis vitae dictum aliquam. In hac habitasse platea dictumst. [...]",
    imageUrl: "/images/thumbnail/thumbnail3.jpg",
    date: { day: '25', month: 'NOV' },
    category: "Visuals",
  },
  {
    title: "DESIGN SPOTLIGHT",
    author: "Olivia Jordan",
    comments: 0,
    excerpt: "Curabitur placerat, nunc nec eleifend tincidunt, nibh nulla dictum turpis, vitae vulputate magna orci sed ex. Donec eleifend scelerisque leo nec eleifend. Vivamus volutpat dolor et velit fermentum aliquam. Sed sagittis felis vitae dictum aliquam. In hac habitasse platea dictumst. [...]",
    imageUrl: "/images/thumbnail/thumbnail4.jpg",
    date: { day: '24', month: 'NOV' },
    category: "Artworks",
  },
  { 
    title: "LIFESTYLE GEMS",
    author: "David Lee",
    comments: 3,
    excerpt: "Curabitur placerat, nunc nec eleifend tincidunt, nibh nulla dictum turpis, vitae vulputate magna orci sed ex. Donec eleifend scelerisque leo nec eleifend. Vivamus volutpat dolor et velit fermentum aliquam. Sed sagittis felis vitae dictum aliquam. In hac habitasse platea dictumst. [...]",
    imageUrl: "/images/thumbnail/thumbnail5.jpg",
    date: { day: '23', month: 'NOV' },
    category: "Insights",
  },
  { 
    title: "CURIOUS FINDS",
    author: "Sarah Chen",
    comments: 5,
    excerpt: "Curabitur placerat, nunc nec eleifend tincidunt, nibh nulla dictum turpis, vitae vulputate magna orci sed ex. Donec eleifend scelerisque leo nec eleifend. Vivamus volutpat dolor et velit fermentum aliquam. Sed sagittis felis vitae dictum aliquam. In hac habitasse platea dictumst. [...]",
    imageUrl: "/images/thumbnail/thumbnail8.jpg",
    date: { day: '22', month: 'NOV' },
    category: "Inspiration",
  },
];


export default function SidebarRight() {
  return (
    <div className="bg-[#f8f8f8] min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 lg:pt-10 lg:pb-24">
        
        <div className="text-right text-gray-500 mb-8">
          <span>Home</span>
          <span className="mx-2">/</span>
          <span className="text-black font-medium">Blog</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-x-16">
          
          <main className="lg:col-span-2">
            {posts.map((post, index) => (
              <BlogPostCard key={index} post={post} />
            ))}
            <Pagination />
          </main>

          {/* ===== SIDEBAR (UPDATED) ===== */}
          <aside className="mt-16 lg:mt-0 lg:pl-8">
            <CategoriesWidget />

            {/* --- NAYI IMAGE YAHAN ADD KI GAYI HAI --- */}
            <div className="my-12">
              <Image
                // NOTE: Is path ko apni image ke sahi path se badal lein
                src="/images/thumbnail/thumbnail9.jpg" 
                alt="Sidebar Image"
                width={400}
                height={500}
                className="rounded-2xl w-full h-auto object-cover"
              />
            </div>

            <TagsWidget />
            <AboutAuthorWidget />
          </aside>

        </div>
      </div>
    </div>
  );
}