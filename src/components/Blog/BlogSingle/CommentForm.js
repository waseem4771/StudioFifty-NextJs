// src/components/CommentForm.js

const CommentForm = () => {
    return (
      <div className="mt-16">
        <h2 className="text-4xl font-extrabold text-black uppercase tracking-wider">LEAVE A REPLY</h2>
        <p className="text-gray-600 mt-2 mb-8">Your email address will not be published. Required fields are marked *</p>
  
        <form>
          <div className="space-y-8">
            {/* Your Comment */}
            <div>
              <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-1">Your Comment *</label>
              <textarea 
                id="comment" 
                name="comment" 
                rows="6"
                className="w-full bg-transparent border-0 border-b border-gray-300 focus:ring-0 focus:border-black transition-colors"
              ></textarea>
            </div>
            
            {/* Name and Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Your Name *</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name"
                  className="w-full bg-transparent border-0 border-b border-gray-300 focus:ring-0 focus:border-black transition-colors"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Your Email *</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  className="w-full bg-transparent border-0 border-b border-gray-300 focus:ring-0 focus:border-black transition-colors"
                />
              </div>
            </div>
            
            {/* Website */}
            <div>
              <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-1">Website</label>
              <input 
                type="text" 
                id="website" 
                name="website"
                className="w-full bg-transparent border-0 border-b border-gray-300 focus:ring-0 focus:border-black transition-colors"
              />
            </div>
  
            {/* Checkbox */}
            <div className="flex items-center">
              <input id="save-info" name="save-info" type="checkbox" className="h-4 w-4 text-black border-gray-300 focus:ring-black" />
              <label htmlFor="save-info" className="ml-3 block text-sm text-gray-700">Save my name, email, and website in this browser for the next time I comment.</label>
            </div>
            
            {/* Submit Button */}
            <div>
              <button 
                type="submit" 
                className="px-8 py-3 border-2 border-black rounded-full uppercase font-bold text-sm tracking-widest hover:bg-black hover:text-white transition-colors"
              >
                Post Comment
              </button>
            </div>
  
          </div>
        </form>
      </div>
    );
  };
  
  export default CommentForm;