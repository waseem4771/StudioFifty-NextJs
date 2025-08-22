// src/components/PostFooter.js
import { ArrowLeft, ArrowRight } from 'lucide-react';

const PostFooter = () => {
  const tags = ["Artsy", "Craft", "Graphics"];
  const socialLinks = ["fb.", "tw.", "pin."];

  return (
    <div className="mt-16 pt-8 border-t border-gray-200">
      {/* Top Row: Tags and Social Links */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex flex-wrap gap-x-4">
          {tags.map((tag) => (
            <a key={tag} href="#" className="text-gray-700 hover:text-black transition-colors">
              {tag}
            </a>
          ))}
        </div>
        <div className="flex gap-x-4">
          {socialLinks.map((link) => (
            <a key={link} href="#" className="font-bold text-black uppercase hover:text-gray-600 transition-colors">
              {link}
            </a>
          ))}
        </div>
      </div>

      {/* Bottom Row: Prev/Next Navigation */}
      <div className="border-t border-gray-200 pt-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 font-bold text-gray-700 hover:text-black transition-colors">
          <ArrowLeft size={18} />
          PREV
        </a>
        <a href="#" className="flex items-center gap-2 font-bold text-gray-700 hover:text-black transition-colors">
          NEXT
          <ArrowRight size={18} />
        </a>
      </div>
    </div>
  );
};

export default PostFooter;