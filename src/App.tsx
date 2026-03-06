import { useState } from "react";

interface ImageItem {
  id: number;
  url: string;
  title: string;
  category: string;
}

const images: ImageItem[] = [
  { id: 1, url: "https://picsum.photos/id/1011/500/600", title: "Mountain", category: "Nature" },
  { id: 2, url: "https://picsum.photos/id/1015/500/700", title: "Forest", category: "Nature" },
  { id: 3, url: "https://picsum.photos/id/1003/500/650", title: "Building", category: "Architecture" },
  { id: 4, url: "https://picsum.photos/id/1025/500/600", title: "Workspace", category: "Tech" },
  { id: 5, url: "https://picsum.photos/id/1040/500/750", title: "City", category: "Architecture" },
  { id: 6, url: "https://picsum.photos/id/1050/500/600", title: "Laptop", category: "Tech" },
];

const categories = ["All", "Nature", "Architecture", "Tech"];

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<ImageItem | null>(null);
  const [darkMode, setDarkMode] = useState(false);

  const filteredImages = images.filter((img) => {
    const matchCategory = category === "All" || img.category === category;
    const matchSearch = img.title.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div
      className={
        darkMode
          ? "bg-gray-900 text-white min-h-screen p-6"
          : "bg-white text-black min-h-screen p-6"
      }
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">

          <h1 className="text-3xl font-bold">PixelFlow Gallery</h1>

          {/* Theme Switch */}
          <label className="flex items-center cursor-pointer">
            <div className="relative">

              <input
                type="checkbox"
                className="sr-only"
                checked={darkMode}
                onChange={() => setDarkMode(!darkMode)}
              />

              <div className="block bg-gray-400 w-14 h-8 rounded-full"></div>

              <div
                className={`absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition ${
                  darkMode ? "translate-x-6" : ""
                }`}
              ></div>

            </div>

            <span className="ml-3 text-sm">
              {darkMode ? "Dark" : "Light"}
            </span>
          </label>

        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="Search images..."
          className="border p-2 rounded w-full mb-4 text-black"
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Category Filter */}
        <div className="flex gap-2 mb-6 flex-wrap">

          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded transition ${
                category === cat
                  ? "bg-black text-white"
                  : "bg-gray-200 text-black"
              }`}
            >
              {cat}
            </button>
          ))}

        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">

          {filteredImages.map((img) => (
            <div
              key={img.id}
              className="cursor-pointer overflow-hidden rounded-xl shadow"
              onClick={() => setSelectedImage(img)}
            >

              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover transition duration-300 hover:scale-105 hover:brightness-90"
              />

            </div>
          ))}

        </div>

        {/* Lightbox */}
        {selectedImage && (

          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">

            <div className="relative">

              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-2 right-2 bg-white text-black px-3 py-1 rounded"
              >
                Close
              </button>

              <img
                src={selectedImage.url}
                alt={selectedImage.title}
                className="max-h-[80vh] rounded-lg"
              />

              <p className="text-center mt-2">
                {selectedImage.title}
              </p>

            </div>

          </div>

        )}

      </div>
    </div>
  );
}

export default App;