import { useState } from 'react';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [product, setProduct] = useState({
    name: "",
    price: Math.floor(Math.random() * 100) + 1,
    buyed: false,
    favourite: false,
    category: "",
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // all / buyed / notBuyed / favourite
  const [sortOption, setSortOption] = useState("nameAsc"); // nameAsc / nameDesc / priceAsc / priceDesc

  const addToCart = (e) => {
    e.preventDefault();
    if (!product.name.trim()) return;

    const newProduct = { ...product, id: Date.now() };
    setProducts([...products, newProduct]);

    // reset input
    setProduct({
      name: "",
      price: Math.floor(Math.random() * 100) + 1,
      buyed: false,
      favourite: false,
      category: "",
    });
  };

  const toggleBuyed = (id) => {
    setProducts(products.map(prod => prod.id === id ? { ...prod, buyed: !prod.buyed } : prod));
  };

  const toggleFavourite = (id) => {
    setProducts(products.map(prod => prod.id === id ? { ...prod, favourite: !prod.favourite } : prod));
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(prod => prod.id !== id));
  };

  // filtriranje
  let filteredProducts = products.filter(prod =>
    prod.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (categoryFilter) {
    filteredProducts = filteredProducts.filter(prod => prod.category === categoryFilter);
  }

  if (statusFilter === "buyed") {
    filteredProducts = filteredProducts.filter(prod => prod.buyed);
  } else if (statusFilter === "notBuyed") {
    filteredProducts = filteredProducts.filter(prod => !prod.buyed);
  } else if (statusFilter === "favourite") {
    filteredProducts = filteredProducts.filter(prod => prod.favourite);
  }

  // sortiranje
  filteredProducts.sort((a, b) => {
    switch (sortOption) {
      case "nameAsc":
        return a.name.localeCompare(b.name);
      case "nameDesc":
        return b.name.localeCompare(a.name);
      case "priceAsc":
        return a.price - b.price;
      case "priceDesc":
        return b.price - a.price;
      default:
        return 0;
    }
  });

  // favourite stats
  const favourites = products.filter(p => p.favourite);
  const favouriteCount = favourites.length;
  const favouritePrice = favourites.reduce((sum, p) => sum + p.price, 0);

  return (
    <>
      <h1>Mini Shopping Cart</h1>

      {/* Search + filter + stats */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />

        <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
          <option value="">All Categories</option>
          <option value="hrana">Hrana</option>
          <option value="tehnika">Tehnika</option>
          <option value="odeca">Odeća</option>
          <option value="kozmetika">Kozmetika</option>
        </select>

        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="buyed">Buyed</option>
          <option value="notBuyed">Not Buyed</option>
          <option value="favourite">Favourite</option>
        </select>

        <select value={sortOption} onChange={e => setSortOption(e.target.value)}>
          <option value="nameAsc">Name ↑</option>
          <option value="nameDesc">Name ↓</option>
          <option value="priceAsc">Price ↑</option>
          <option value="priceDesc">Price ↓</option>
        </select>

        <span style={{ marginLeft: "10px" }}>
          Favourites: {favouriteCount} - ${favouritePrice}
        </span>
      </div>

      {/* Add product form */}
      <form onSubmit={addToCart}>
        <input
          type="text"
          placeholder="Enter product name"
          value={product.name}
          onChange={e => setProduct({ ...product, name: e.target.value })}
        />
        <select
          value={product.category}
          onChange={e => setProduct({ ...product, category: e.target.value })}
        >
          <option value="">Select category</option>
          <option value="hrana">Hrana</option>
          <option value="tehnika">Tehnika</option>
          <option value="odeca">Odeća</option>
          <option value="kozmetika">Kozmetika</option>
        </select>
        <button type="submit">Add Product</button>
      </form>

      {/* Products list */}
      <ul>
        {filteredProducts.length > 0 ? (
          filteredProducts.map(prod => (
            <li key={prod.id}>
              {prod.name} - ${prod.price} ({prod.category})
              <input
                type="checkbox"
                checked={prod.buyed}
                onChange={() => toggleBuyed(prod.id)}
                title="Buyed"
              />
              <button onClick={() => toggleFavourite(prod.id)}>❤</button>
              <button onClick={() => deleteProduct(prod.id)}>Delete</button>
            </li>
          ))
        ) : (
          <p>No products found</p>
        )}
      </ul>
    </>
  );
}

export default App;
