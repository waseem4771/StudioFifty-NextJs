

// import Image from 'next/image'; // Image component ko import karna zaroori hai
// import BlogPostCard from './BlogPostCard';
// import CategoriesWidget from './CategoriesWidget';
// import TagsWidget from './TagsWidget';
// import Pagination from './Pagination';
// import AboutAuthorWidget from './AboutAuthorWidget';

// const posts = [
//   {
//     title: "DESIGN SPOTLIGHT",
//     author: "Olivia Jordan",
//     comments: 0,
//     imageUrl: "/images/thumbnail/thumbnail4.jpg",
//     date: { day: '24', month: 'NOV' },
//     category: "Artworks",
//   },
// ];


// export default function SidebarRight() {
//   return (
//     <div className="bg-[#f8f8f8] min-h-screen">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 lg:pt-10 lg:pb-24">
        
//         <div className="text-right text-gray-500 mb-8">
//           <span>Home / Blog</span>
//           <span className="mx-2">/</span>
//           <span className="text-black font-medium">Design spotlight</span>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-x-16">
          
//           <main className="lg:col-span-2">
//             {posts.map((post, index) => (
//               <BlogPostCard key={index} post={post} />
//             ))}
//             <Pagination />
//           </main>

//           {/* ===== SIDEBAR (UPDATED) ===== */}
//           <aside className="mt-16 lg:mt-0 lg:pl-8">
//             <CategoriesWidget />

//             {/* --- NAYI IMAGE YAHAN ADD KI GAYI HAI --- */}
//             <div className="my-12">
//               <Image
//                 // NOTE: Is path ko apni image ke sahi path se badal lein
//                 src="/images/thumbnail/thumbnail9.jpg" 
//                 alt="Sidebar Image"
//                 width={400}
//                 height={500}
//                 className="rounded-2xl w-full h-auto object-cover"
//               />
//             </div>

//             <TagsWidget />
//             <AboutAuthorWidget />
//           </aside>

//         </div>
//       </div>
//     </div>
//   );
// }










// import Image from 'next/image';
// import BlogPostCard from './BlogPostCard'; // Is path ko check kar lein, behtar hai '@/components/BlogPostCard' istemal karein
// import CategoriesWidget from './CategoriesWidget';
// import TagsWidget from './TagsWidget';
// import AboutAuthorWidget from './AboutAuthorWidget';
// // Pagination ka import hata diya gaya hai

// const posts = [
//   // Sirf ek post ka data rakha gaya hai
//   {
//     title: "DESIGN SPOTLIGHT",
//     author: "Olivia Jordan",
//     comments: 0,
//     imageUrl: "/images/thumbnail/thumbnail4.jpg",
//     date: { day: '24', month: 'NOV' },
//     category: "Artworks",
//   },
// ];


// export default function SidebarRight() {
//   return (
//     <div className="bg-[#f8f8f8] min-h-screen">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 lg:pt-10 lg:pb-24">
        
//         {/* Breadcrumb ko update kar diya gaya hai */}
//         <div className="text-right text-gray-500 mb-8">
//           <span>Home / Blog</span>
//           <span className="mx-2">/</span>
//           <span className="text-black font-medium">Design spotlight</span>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-x-16">
          
//           <main className="lg:col-span-2">
//             {posts.map((post, index) => (
//               <BlogPostCard key={index} post={post} />
//             ))}
//             {/* Pagination component yahan se hata diya gaya hai */}
//           </main>

//           {/* ===== SIDEBAR ===== */}
//           <aside className="mt-16 lg:mt-0 lg:pl-8">
//             <CategoriesWidget />
//             <div className="my-12">
//               <Image
//                 src="/images/thumbnail/thumbnail9.jpg" 
//                 alt="Sidebar Image"
//                 width={400}
//                 height={500}
//                 className="rounded-2xl w-full h-auto object-cover"
//               />
//             </div>
//             <TagsWidget />
//             <AboutAuthorWidget />
//           </aside>

//         </div>
//       </div>
//     </div>
//   );
// }
















import Image from 'next/image';
import BlogPostCard from './BlogPostCard'; 
import CategoriesWidget from './CategoriesWidget';
import TagsWidget from './TagsWidget';
import AboutAuthorWidget from './AboutAuthorWidget';
// Step 1: Naye components ko import karein
import PostContent from './PostContent';
import PostFooter from './PostFooter';
import AuthorBox from './AuthorBox';
import CommentForm from './CommentForm';

const posts = [
  {
    title: "DESIGN SPOTLIGHT",
    author: "Olivia Jordan",
    comments: 0,
    imageUrl: "/images/thumbnail/thumbnail4.jpg",
    date: { day: '24', month: 'NOV' },
    category: "Artworks",
  },
];


export default function SidebarRight() {
  return (
    <div className="bg-[#f8f8f8] min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 lg:pt-10 lg:pb-24">
        
        <div className="text-right text-gray-500 mb-8">
          <span>Home / Blog</span>
          <span className="mx-2">/</span>
          <span className="text-black font-medium">Design spotlight</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-x-16">
          
          <main className="lg:col-span-2">
            
            {/* Pehla hissa: BlogPostCard (jaisa aapne kaha tha) */}
            {posts.map((post, index) => (
              <BlogPostCard key={index} post={post} />
            ))}

            {/* --- STEP 2: NAYE COMPONENTS YAHAN NEECHE ADD KAR DIYE GAYE HAIN --- */}
            
            {/* Post ka baaki content */}
            <PostContent />

            {/* Post ka footer */}
            <PostFooter />

            {/* Author ka box */}
            <AuthorBox />

            {/* Comment ka form */}
            <CommentForm />
            
          </main>

          {/* ===== SIDEBAR (waisa hi hai) ===== */}
          <aside className="mt-16 lg:mt-0 lg:pl-8">
            <CategoriesWidget />
            <div className="my-12">
              <Image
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