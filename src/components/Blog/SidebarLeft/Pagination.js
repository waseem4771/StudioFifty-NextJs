// src/components/Pagination.js
import { MoveRight } from 'lucide-react';

const Pagination = () => {
  return (
    <nav className="flex items-center justify-center space-x-4 mt-12">
      <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-black text-white font-bold">1</a>
      <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors">2</a>
      <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors">3</a>
      <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors">
        <MoveRight size={20} />
      </a>
    </nav>
  );
};

export default Pagination;