

// src/app/blog/BlogGrid/BlogGrid.js

import BlogHero from './BlogHero';
import BlogPostCard from './BlogPostCard';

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
      {/* <-- YAHAN BACKGROUND COLOR BLACK KAR DIYA GAYA HAI --> */}
      <div className="bg-black min-h-screen">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 lg:pt-10 lg:pb-24">
          
          <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-x-16">
            
            <main className="lg:col-span-2">
              {posts.map((post, index) => (
                <BlogPostCard key={index} post={post} />
              ))}
            </main>

            <aside className="mt-16 lg:mt-0 lg:pl-8">
              {/* Sidebar khaali hai */}
            </aside>

          </div>
        </div>
      </div>
    </>
  );
}