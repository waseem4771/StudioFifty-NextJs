// src/app/blog/BlogGrid/BlogGrid.js

// Sidebar ke components ke imports hata diye gaye hain
import BlogHero from './BlogHero';
import BlogPostCard from './BlogPostCard';
import Pagination from './Pagination';

const posts = [
  // ...aapka posts ka data yahan hai...
  {
    title: "ARTFUL CREATIONS",
    author: "Olivia Jordan",
    comments: 0,
    imageUrl: "/images/thumbnail/thumbnail3.jpg",
    date: { day: '25', month: 'NOV' },
    category: "Visuals",
  },
  {
    title: "DESIGN SPOTLIGHT",
    author: "Olivia Jordan",
    comments: 0,
    imageUrl: "/images/thumbnail/thumbnail4.jpg",
    date: { day: '24', month: 'NOV' },
    category: "Artworks",
  },
  { 
    title: "LIFESTYLE GEMS",
    author: "David Lee",
    comments: 3,
    imageUrl: "/images/thumbnail/thumbnail5.jpg",
    date: { day: '23', month: 'NOV' },
    category: "Insights",
  },
  { 
    title: "CURIOUS FINDS",
    author: "Sarah Chen",
    comments: 5,
    imageUrl: "/images/thumbnail/thumbnail8.jpg",
    date: { day: '22', month: 'NOV' },
    category: "Inspiration",
  },
];


export default function BlogGrid() {
  return (
    <>
   
    <BlogHero/>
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

          {/* ===== SIDEBAR AB KHAALI HAI ===== */}
          <aside className="mt-16 lg:mt-0 lg:pl-8">
            {/* Yahan se sab kuch remove kar diya gaya hai */}
          </aside>

        </div>
      </div>
    </div>
   
    </>
  );
}