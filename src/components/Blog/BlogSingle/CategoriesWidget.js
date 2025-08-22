// src/components/CategoriesWidget.js

const CategoriesWidget = () => {
    const categories = [
      "Artworks",
      "Insights",
      "Inspiration",
      "Portraits",
      "Techniques",
      "Visuals",
    ];
  
    return (
      // Container se background, padding aur shadow hata diye gaye hain
      <div className="mb-12">
        <h3 className="text-3xl font-extrabold mb-4 text-black tracking-wide">
          Categories
        </h3>
        <ul className="space-y-3">
          {categories.map((category) => (
            <li key={category}>
              <a href="#" className="text-gray-700 hover:text-black transition-colors text-lg">
                {category}
              </a>
            </li>
          ))}
        </ul>
      </div>
    );
  };
  
  export default CategoriesWidget;