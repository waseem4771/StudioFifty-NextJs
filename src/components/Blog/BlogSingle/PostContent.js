// // src/components/PostContent.js

// import Image from 'next/image';
// import { Quote } from 'lucide-react'; // Quote icon ke liye

// const PostContent = ({ post }) => {
//   return (
//     <div>
//       {/* 1. Post ki Main Image */}
//       <div className="relative mb-8 w-full overflow-hidden rounded-2xl aspect-[4/3]">
//         <Image
//           src={post.imageUrl}
//           alt={post.title}
//           fill
//           className="object-cover"
//         />
//         <div className="absolute top-0 right-0 bg-white text-center px-4 py-2 rounded-lg shadow-lg z-10">
//           <p className="text-3xl font-black text-gray-900">{post.date.day}</p>
//           <p className="text-sm uppercase font-bold text-gray-600 tracking-wider">{post.date.month}</p>
//         </div>
//       </div>

//       {/* 2. Post ka Title aur Author Info */}
//       <div className="mb-8">
//         <h1 className="text-4xl lg:text-5xl font-extrabold mb-3 uppercase tracking-wide">
//           {post.title}
//         </h1>
//         <div className="text-gray-500 text-sm">
//           <span>by {post.author}</span>
//           <span className="mx-2">/</span>
//           <span>{post.comments} Comments</span>
//           <span className="mx-2">/</span>
//           <span className="text-black font-medium">{post.category}</span>
//         </div>
//       </div>

//       {/* --- YAHAN SE AAPKA NAYA DESIGN SHURU HOTA HAI --- */}
      
//       {/* 3. Pehla Paragraph */}
//       <p className="text-gray-600 leading-relaxed mb-8 text-lg">
//         Curabitur placerat, nunc nec eleifend tincidunt, nibh nulla dictum turpis, vitae vulputate magna orci sed ex. Donec eleifend scelerisque leo nec eleifend. Vivamus volutpat dolor et velit fermentum aliquam. Sed sagittis felis vitae dictum aliquam. In hac habitasse platea dictumst. Vivamus malesuada tempor sem. Donec malesuada vestibulum accumsan. Cras sed odio vehicula, finibus ante at, fermentum libero.
//       </p>

//       {/* 4. Dusra Paragraph */}
//       <p className="text-gray-600 leading-relaxed mb-12 text-lg">
//         Curabitur placerat, nunc nec eleifend tincidunt, nibh nulla dictum turpis, vitae vulputate magna orci sed ex. Donec eleifend scelerisque leo nec eleifend. Vivamus volutpat dolor et velit fermentum aliquam ed sagittis felis vitae dictum aliquam. In hac habitasse platea dictumst. Vivamus malesuada tempor sem.
//       </p>

//       {/* 5. Blockquote Section */}
//       <blockquote className="my-12 flex items-start gap-4">
//         <Quote size={80} className="text-gray-800 transform -scale-x-100" strokeWidth={1.5} />
//         <p className="text-3xl font-bold text-black leading-snug tracking-tight">
//           lorem ipsum dolor sit amet constur adispicing elitnsequat urna vel dui vebulum eget fermentum elit tincidunt
//         </p>
//       </blockquote>
      
//       {/* 6. Teesra Paragraph */}
//       <p className="text-gray-600 leading-relaxed my-12 text-lg">
//         Curabitur placerat, nunc nec eleifend tincidunt, nibh nulla dictum turpis, vitae vulputate magna orci sed ex. Donec eleifend scelerisque leo nec eleifend. Vivamus volutpat dolor et velit fermentum aliquam. Sed sagittis felis vitae dictum aliquam. In hac habitasse platea dictumst ivamus malesuada tempor sem onccumsan. Cras sed odio vehicula, finibus ante at, fermentum libero.
//       </p>
      
//       {/* 7. Sub-heading */}
//       <h2 className="text-4xl font-extrabold text-black my-8">
//         Sedine volum
//       </h2>
      
//       {/* 8. Chautha Paragraph */}
//       <p className="text-gray-600 leading-relaxed mb-12 text-lg">
//         Curabitur placerat, nunc nec eleifend tincidunt, nibh nulla dictum turpis, vitae vulputate magna orci sed ex. Donec eleifend scelerisque leo nec eleifend. Vivamus volutpat dolor et velit fermentum aliquam. In hac habitasse platea dictumst ivamus malesuada tempor sem onec malesuada vestibulum accumsan. Cras sed odio vehicula, finibus ante at, fermentum libero.
//       </p>
      
//       {/* 9. Pehli Embedded Image */}
//       <div className="my-12">
//           <Image src="/images/thumbnail/thumbnail9.jpg" alt="Embedded Image 1" width={800} height={500} className="rounded-2xl" />
//       </div>
      
//       {/* 10. Dusri Embedded Image */}
//       <div className="my-12">
//           <Image src="/images/thumbnail/thumbnail3.jpg" alt="Embedded Image 2" width={800} height={500} className="rounded-2xl" />
//       </div>

//       {/* 11. Aakhri Paragraph */}
//       <p className="text-gray-600 leading-relaxed mt-12 text-lg">
//         Curabitur placerat, nunc nec eleifend tincidunt, nibh nulla dictum turpis, vitae vulputate magna orci sed ex. Donec eleifend scelerisque leo nec eleifend. Vivamus volutpat dolor et velit fermentum aliquam. Sed sagittis felis vitae dictum aliquam. In hac habitasse platea dictumst ivamus malesuada tempor sem onec malesuada vestibulum accumsan. Cras sed odio vehicula, finibus ante at, fermentum libero.
//       </p>

//     </div>
//   );
// };

// export default PostContent;

















// src/components/PostContent.js

import Image from 'next/image';
import { Quote } from 'lucide-react';

// Is component se image aur title wala hissa hata diya gaya hai
const PostContent = () => {
  return (
    // Ek top border add kar diya hai taake yeh pichle section se alag dikhe
    <div className="mt-12 pt-12 border-t border-gray-200">
      
      {/* Pehla Paragraph */}
      <p className="text-gray-600 leading-relaxed mb-8 text-lg">
        Curabitur placerat, nunc nec eleifend tincidunt, nibh nulla dictum turpis, vitae vulputate magna orci sed ex. Donec eleifend scelerisque leo nec eleifend. Vivamus volutpat dolor et velit fermentum aliquam. Sed sagittis felis vitae dictum aliquam. In hac habitasse platea dictumst. Vivamus malesuada tempor sem. Donec malesuada vestibulum accumsan. Cras sed odio vehicula, finibus ante at, fermentum libero.
      </p>

      {/* Dusra Paragraph */}
      <p className="text-gray-600 leading-relaxed mb-12 text-lg">
        Curabitur placerat, nunc nec eleifend tincidunt, nibh nulla dictum turpis, vitae vulputate magna orci sed ex. Donec eleifend scelerisque leo nec eleifend. Vivamus volutpat dolor et velit fermentum aliquam ed sagittis felis vitae dictum aliquam. In hac habitasse platea dictumst. Vivamus malesuada tempor sem.
      </p>

      {/* Blockquote Section */}
      <blockquote className="my-12 flex items-start gap-4">
        <Quote size={80} className="text-gray-800 transform -scale-x-100" strokeWidth={1.5} />
        <p className="text-3xl font-bold text-black leading-snug tracking-tight">
          lorem ipsum dolor sit amet constur adispicing elitnsequat urna vel dui vebulum eget fermentum elit tincidunt
        </p>
      </blockquote>
      
      {/* Teesra Paragraph */}
      <p className="text-gray-600 leading-relaxed my-12 text-lg">
        Curabitur placerat, nunc nec eleifend tincidunt, nibh nulla dictum turpis, vitae vulputate magna orci sed ex. Donec eleifend scelerisque leo nec eleifend. Vivamus volutpat dolor et velit fermentum aliquam. Sed sagittis felis vitae dictum aliquam. In hac habitasse platea dictumst ivamus malesuada tempor sem onccumsan. Cras sed odio vehicula, finibus ante at, fermentum libero.
      </p>
      
      {/* Sub-heading */}
      <h2 className="text-4xl font-extrabold text-black my-8">
        Sedine volum
      </h2>
      
      {/* Chautha Paragraph */}
      <p className="text-gray-600 leading-relaxed mb-12 text-lg">
        Curabitur placerat, nunc nec eleifend tincidunt, nibh nulla dictum turpis, vitae vulputate magna orci sed ex. Donec eleifend scelerisque leo nec eleifend. Vivamus volutpat dolor et velit fermentum aliquam. In hac habitasse platea dictumst ivamus malesuada tempor sem onec malesuada vestibulum accumsan. Cras sed odio vehicula, finibus ante at, fermentum libero.
      </p>
      
      {/* Pehli Embedded Image */}
      <div className="my-12">
          <Image src="/images/thumbnail/thumbnail9.jpg" alt="Embedded Image 1" width={800} height={500} className="rounded-2xl" />
      </div>
      
      {/* Dusri Embedded Image */}
      <div className="my-12">
          <Image src="/images/thumbnail/thumbnail10.jpg" alt="Embedded Image 2" width={800} height={500} className="rounded-2xl" />
      </div>

      {/* Aakhri Paragraph */}
      <p className="text-gray-600 leading-relaxed mt-12 text-lg">
        Curabitur placerat, nunc nec eleifend tincidunt, nibh nulla dictum turpis, vitae vulputate magna orci sed ex. Donec eleifend scelerisque leo nec eleifend. Vivamus volutpat dolor et velit fermentum aliquam. Sed sagittis felis vitae dictum aliquam. In hac habitasse platea dictumst ivamus malesuada tempor sem onec malesuada vestibulum accumsan. Cras sed odio vehicula, finibus ante at, fermentum libero.
      </p>

    </div>
  );
};

export default PostContent;








