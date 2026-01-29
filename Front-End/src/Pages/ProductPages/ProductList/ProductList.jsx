import { useState, useEffect, useMemo } from "react";
import Fuse from "fuse.js";

import { getAllProducts } from "../../../services/productService";
import ProductCard from "../../../components/ProductCard/ProductCard";

import "./ProductList.css";

function ProductList() {
  // states
  const [allProducts, setAllProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchText, setSearchText] = useState("");

  // categories
  const categories = ["all", ...new Set(allProducts.map(p => p.category).filter(Boolean))];

  // bring data
  async function getAllProductsFromServer() {
    try {
      setIsLoading(true);
      const data = await getAllProducts();
      setAllProducts(data.allProducts || []);
      setErrorMessage("");
    } catch (error) {
      setErrorMessage("Failed to load products. Please try again.");
    }
    setIsLoading(false);
  }

  useEffect(() => {
    getAllProductsFromServer();
  }, []);

  // search
  const fuse = useMemo(() => {
    return new Fuse(allProducts, {
      keys: ["name", "category", "sku"],
      threshold: 0.4,
    });
  }, [allProducts]);

  function categoryFilter(productsList) {
    if (selectedCategory === "all") return productsList;
    return productsList.filter(
      (product) => product.category === selectedCategory
    );
  }

  let filteredProducts = categoryFilter(allProducts);

  if (searchText.trim() !== "") {
    const text = searchText.trim().toLowerCase();

    const skuMatches = allProducts.filter((product) =>
      (product.sku || "").toLowerCase().includes(text)
    );

    const results =
      skuMatches.length > 0
        ? skuMatches
        : fuse.search(searchText).map((result) => result.item);

    filteredProducts = categoryFilter(results);
  }

  // loading & error
  if (isLoading) {
    return (
      <div className="product-list">
        <p className="message">Loading products...</p>
      </div>
    );
  }

  if (errorMessage) {
    return (
      <div className="product-list">
        <p className="message error">{errorMessage}</p>
        <button className="retry-button" onClick={getAllProductsFromServer}>
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="product-list">
      <div className="header">
        <h1 className="title">All Products</h1>
        <p className="count">{filteredProducts.length} items</p>
      </div>

      {/* Search */}
      <div className="search-box">
        <input
          className="search-input"
          type="text"
          placeholder="Search by name, category, or SKU..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      {/* Categories */}
      <div className="categories">
        {categories.map((category) => (
          <button
            key={category}
            className={`category-button ${
              selectedCategory === category ? "active" : ""
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Cards */}
      {filteredProducts.length === 0 ? (
        <p className="message">No products found.</p>
      ) : (
        <div className="cards-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product._id || product.id}
              product={product}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;
