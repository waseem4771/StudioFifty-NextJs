// // src/components/AuthorBox.js
// import Image from 'next/image';

// const AuthorBox = () => {
//   return (
//     <div className="mt-16 py-12 border-t border-gray-200 flex items-center gap-8">
//       <div className="flex-shrink-0">
//         <Image 
//           // NOTE: Is path ko author ki image ke path se badal lein
//           src="/images/Testimonial/testamonial4.jpg" 
//           alt="Olivia Jordan" 
//           width={144} 
//           height={144}
//           className="rounded-full object-cover w-36 h-36"
//         />
//       </div>
//       <div>
//         <h3 className="text-3xl font-extrabold text-black mb-2">Olivia Jordan</h3>
//         <p className="text-gray-600 leading-relaxed text-lg">
//           Sem consectetur venenatis urna morbi vitae volutpat metus integer finibus risus mi sed gravida nisi lobortis at proin lacinia ex nec enim bibendum nec erdum arcu pellentesque purus ligula commodo id erat eu mollis henrerit.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default AuthorBox;











// src/components/AuthorBox.js
import Image from 'next/image';

const AuthorBox = () => {
  return (
    // Step 1: Flex direction ko mobile ke liye column aur desktop ke liye row kar diya hai
    <div className="mt-16 py-12 border-t border-gray-200 flex flex-col items-center gap-8 text-center md:flex-row md:items-center md:text-left">
      
      {/* Step 2: Image wala hissa waisa hi rahega */}
      <div className="flex-shrink-0">
        <Image 
          // NOTE: Is path ko author ki image ke path se badal lein
          src="/images/Testimonial/testamonial4.jpg" 
          alt="Olivia Jordan" 
          width={144} 
          height={144}
          className="rounded-full object-cover w-36 h-36"
        />
      </div>
      
      {/* Step 3: Text wala hissa bhi waisa hi rahega */}
      <div>
        <h3 className="text-3xl font-extrabold text-black mb-2">Olivia Jordan</h3>
        <p className="text-gray-600 leading-relaxed text-lg">
          Sem consectetur venenatis urna morbi vitae volutpat metus integer finibus risus mi sed gravida nisi lobortis at proin lacinia ex nec enim bibendum nec erdum arcu pellentesque purus ligula commodo id erat eu mollis henrerit.
        </p>
      </div>
    </div>
  );
};

export default AuthorBox;