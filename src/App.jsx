import { useState, useEffect } from "react";
import "./App.css";
import ProductCard from "./components/ProductCard";

const initialProducts = [
  {
    id: 1,
    name: "Wireless Mouse",
    price: 25,
    category: "Tech",
    image: "https://m.media-amazon.com/images/I/51KmxQjXBlL.jpg",
    isFavorite: false,
  },
  {
    id: 2,
    name: "Yoga Mat",
    price: 35,
    category: "Fitness",
    image:
      "https://i5.walmartimages.com/asr/7194b717-6574-4f1b-9bc4-b78abda9fc5b_1.13371ceb48ae6d7c084827890f75235e.jpeg",
    isFavorite: false,
  },
  {
    id: 3,
    name: "Coffee Maker",
    price: 45,
    category: "Home",
    image:
      "https://i5.walmartimages.com/seo/Mainstays-12-Cup-Coffee-Maker-Black-Drip-Coffee-Maker_c6cecda8-0638-416f-a6d9-251b516ab39f.488115bd9ec2591a56a893ff17dcb234.jpeg",
    isFavorite: false,
  },
  {
    id: 4,
    name: "Headphones",
    price: 65,
    category: "Tech",
    image: "https://m.media-amazon.com/images/I/610ub5kytVL.jpg",
    isFavorite: false,
  },
];

function App() {
  const [products, setProducts] = useState(initialProducts);
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");

  const categories = ["All", "Tech", "Home", "Fitness"];
  const totalFavorites = products.filter((p) => p.isFavorite === true).length;

  const filteredProducts =
    filter === "All" ? products : products.filter((p) => p.category === filter);

  const handleToggleFavorite = (id) => {
    const updated = products.map((p) =>
      p.id === id ? { ...p, isFavorite: !p.isFavorite } : p
    );
    setProducts(updated);
  };

  const visibleProducts = filteredProducts.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="app">
      <h1>🛍️ Product Gallery</h1>
      <div className="search">
        <input
          type="text"
          placehodler="Search product..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <p>Total Favorites ❤️: {totalFavorites}</p>
      <p>Filter by category:</p>
      <select onClick={(e) => setFilter(e.target.value)}>
        {categories.map((cat, i) => (
          <option key={cat} className={filter === cat ? "active" : ""}>
            {cat}
          </option>
        ))}
      </select>
      <div className="grid">
        {products &&
          visibleProducts.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
      </div>
    </div>
  );
}

export default App;
