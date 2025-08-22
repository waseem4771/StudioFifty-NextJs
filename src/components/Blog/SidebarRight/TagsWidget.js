// src/components/TagsWidget.js

const TagsWidget = () => {
    const tags = [
      "Artsy", "Craft", "Graphics", "Prints", "Studio",
      "Styles", "Tech", "Trendy", "Visuals", "Works",
    ];
  
    return (
      // Container se background, padding aur shadow hata diye gaye hain
      <div className="mb-12">
        <h3 className="text-3xl font-extrabold mb-4 text-black tracking-wide">
          Tags
        </h3>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {tags.map((tag) => (
            <a
              key={tag}
              href="#"
              // Style badal kar simple text link kar diya gaya hai
              className="text-gray-700 hover:text-black transition-colors text-lg"
            >
              {tag}
            </a>
          ))}
        </div>
      </div>
    );
  };
  
  export default TagsWidget;