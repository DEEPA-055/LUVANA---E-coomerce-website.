import React from "react";
import { Link } from "react-router-dom";
import products from "../data/products.json";

const Home = () => {
  const featured = products.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background with animated elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-pink-400/20 to-rose-400/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="relative container-px container-max py-24 grid gap-12 lg:grid-cols-2 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight text-gradient text-shadow">
                luvana — connecting artisans to global hearts
              </h1>
              <p className="text-lg text-slate-600 max-w-prose leading-relaxed">
                Discover handcrafted treasures and the stories behind them. Every purchase supports artisan livelihoods and preserves culture.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/shop" className="btn-primary text-center">
                Shop Now
              </Link>
              <Link to="/about" className="btn-outline text-center">
                Learn More
              </Link>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-indigo-600">500+</div>
                <div className="text-sm text-slate-600">Artisans</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">1000+</div>
                <div className="text-sm text-slate-600">Products</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-pink-600">50+</div>
                <div className="text-sm text-slate-600">Countries</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 p-1 shadow-glow-lg">
                <div className="w-full h-full rounded-[23px] bg-[url('https://images.unsplash.com/photo-1469474968028-56623f02e42e')] bg-cover bg-center"></div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-pink-400 to-rose-500 rounded-2xl shadow-glow animate-float flex items-center justify-center">
                <span className="text-white text-2xl">✨</span>
              </div>
              <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-2xl shadow-glow animate-float" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="container-px container-max py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">Featured Artisans & Products</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">Discover our curated collection of handcrafted treasures from talented artisans around the world</p>
        </div>
        
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, index) => (
            <Link key={p.id} to={`/product/${p.id}`} className="group">
              <div className="card-modern overflow-hidden transform transition-all duration-500 hover:scale-105" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="relative overflow-hidden">
                  <div className="aspect-square bg-gradient-to-br from-slate-100 to-slate-200 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" 
                       style={{ backgroundImage: `url(${p.images[0]})` }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors duration-200">{p.name}</h3>
                    <span className="font-bold text-lg text-gradient">₹{p.price}</span>
                  </div>
                  <p className="text-sm text-slate-600">By {p.artisan}</p>
                  <div className="pt-2">
                    <span className="inline-flex items-center text-sm text-indigo-600 font-medium group-hover:text-indigo-700 transition-colors duration-200">
                      View Details
                      <svg className="ml-1 w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link to="/shop" className="btn-outline">
            View All Products
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="container-px container-max pb-24">
        <div className="relative overflow-hidden rounded-3xl gradient-primary text-white p-12 sm:p-16 shadow-glow-lg">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 max-w-3xl">
            <h3 className="text-3xl sm:text-4xl font-bold mb-6">About Us</h3>
            <p className="text-xl text-white/90 leading-relaxed mb-8">
              ArtisanConnect by Luvana empowers artisans through verified listings and storytelling, ensuring fair visibility and access to global markets.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/about" className="btn-secondary bg-white/20 hover:bg-white/30 text-white border-white/30">
                Learn More
              </Link>
              <Link to="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-indigo-600">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container-px container-max pb-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">Why Choose Luvana?</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">We're committed to creating meaningful connections between artisans and customers worldwide</p>
        </div>
        
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: "🌍",
              title: "Global Reach",
              description: "Connect with artisans from over 50 countries and discover unique cultural treasures."
            },
            {
              icon: "🤝",
              title: "Fair Trade",
              description: "Support sustainable livelihoods with transparent pricing and fair compensation."
            },
            {
              icon: "✨",
              title: "Quality Craftsmanship",
              description: "Every product is carefully selected for its quality and cultural significance."
            }
          ].map((feature, index) => (
            <div key={index} className="card-glass p-8 text-center group hover:scale-105 transition-transform duration-300">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;


