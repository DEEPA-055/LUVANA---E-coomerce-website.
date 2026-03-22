import React, { useState } from "react";
import { Link } from "react-router-dom";
import products from "../data/products.json";

const Shop = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Get unique categories
  const categories = ["all", ...new Set(products.map(p => p.category))];

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.artisan.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="container-px container-max py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-6">Discover Artisan Treasures</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Explore our curated collection of handcrafted products from talented artisans around the world
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-12 space-y-6">
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products or artisans..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-6 py-4 pl-14 text-lg border-0 rounded-2xl shadow-soft focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-white transition-all duration-200"
              />
              <div className="absolute left-5 top-1/2 transform -translate-y-1/2 text-slate-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                  selectedCategory === category
                    ? "bg-indigo-600 text-white shadow-glow"
                    : "bg-white/80 text-slate-700 hover:bg-white hover:shadow-soft backdrop-blur-sm"
                }`}
              >
                {category === "all" ? "All Products" : category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          {/* Results Count */}
          <div className="text-center text-slate-600">
            Showing {filteredProducts.length} of {products.length} products
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product, index) => (
              <div key={product.id} className="group">
                <div className="card-modern overflow-hidden transform transition-all duration-500 hover:scale-105" 
                     style={{ animationDelay: `${index * 0.05}s` }}>
                  {/* Product Image */}
                  <Link to={`/product/${product.id}`}>
                    <div className="relative overflow-hidden">
                      <div className="aspect-square bg-gradient-to-br from-slate-100 to-slate-200 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" 
                           style={{ backgroundImage: `url(${product.images[0]})` }} />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      
                      {/* Category Badge */}
                      <div className="absolute top-3 left-3">
                        <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium text-slate-700 rounded-full shadow-soft">
                          {product.category}
                        </span>
                      </div>
                    </div>
                  </Link>

                  {/* Product Info */}
                  <div className="p-6 space-y-4">
                    <div className="space-y-2">
                      <Link to={`/product/${product.id}`} className="block">
                        <h3 className="font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors duration-200 line-clamp-2">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="text-sm text-slate-600">By {product.artisan}</p>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-gradient">₹{product.price}</span>
                      <div className="flex items-center text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2">
                      <Link to={`/product/${product.id}`} className="btn-primary w-full text-center text-sm">
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* No Results State */
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-semibold text-slate-800 mb-2">No products found</h3>
            <p className="text-slate-600 mb-6">Try adjusting your search terms or category filters</p>
            <button 
              onClick={() => { setSearchTerm(""); setSelectedCategory("all"); }}
              className="btn-outline"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Newsletter Signup */}
        <div className="mt-24">
          <div className="card-glass p-12 text-center">
            <h3 className="text-2xl font-bold text-slate-800 mb-4">Stay Updated</h3>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
              Get notified about new artisan products, exclusive offers, and stories from around the world
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <button className="btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;


