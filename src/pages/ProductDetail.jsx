import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data/products.json";
import FakePaymentButton from "../components/FakePaymentButton.jsx";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😔</div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Product Not Found</h2>
          <p className="text-slate-600 mb-6">The product you're looking for doesn't exist or has been removed.</p>
          <Link to="/shop" className="btn-primary">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="container-px container-max py-16">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-slate-600">
            <li><Link to="/" className="hover:text-indigo-600 transition-colors">Home</Link></li>
            <li><span className="mx-2">/</span></li>
            <li><Link to="/shop" className="hover:text-indigo-600 transition-colors">Shop</Link></li>
            <li><span className="mx-2">/</span></li>
            <li className="text-slate-800 font-medium">{product.name}</li>
          </ol>
        </nav>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Image Gallery */}
          <div className="space-y-6">
            {/* Main Image */}
            <div className="relative overflow-hidden rounded-3xl shadow-soft">
              <div className="aspect-square bg-gradient-to-br from-slate-100 to-slate-200">
                <img 
                  src={product.images[selectedImage]} 
                  alt={product.name} 
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" 
                />
              </div>
              
              {/* Category Badge */}
              <div className="absolute top-4 left-4">
                <span className="px-4 py-2 bg-white/90 backdrop-blur-sm text-sm font-medium text-slate-700 rounded-full shadow-soft">
                  {product.category}
                </span>
              </div>
              
              {/* Favorite Button */}
              <button className="absolute top-4 right-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-soft flex items-center justify-center text-slate-600 hover:text-pink-500 transition-all duration-200 hover:scale-110">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-5 gap-3">
              {product.images.map((src, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative overflow-hidden rounded-xl border-2 transition-all duration-200 ${
                    selectedImage === idx 
                      ? 'border-indigo-500 shadow-glow' 
                      : 'border-slate-200 hover:border-indigo-300'
                  }`}
                >
                  <div className="aspect-square bg-gradient-to-br from-slate-100 to-slate-200">
                    <img 
                      src={src} 
                      alt={`${product.name} ${idx + 1}`} 
                      className="h-full w-full object-cover" 
                    />
                  </div>
                  {selectedImage === idx && (
                    <div className="absolute inset-0 bg-indigo-500/20 flex items-center justify-center">
                      <div className="w-3 h-3 bg-indigo-500 rounded-full"></div>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Product Information */}
          <div className="space-y-8">
            {/* Header */}
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 leading-tight">{product.name}</h1>
              <div className="flex items-center gap-4">
                <div className="text-3xl font-bold text-gradient">₹{product.price}</div>
                <div className="flex items-center text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="ml-2 text-sm text-slate-600">(4.8/5)</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-800">Description</h3>
              <p className="text-slate-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Product Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-800">Product Details</h3>
              <div className="grid gap-3">
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-600">Category</span>
                  <span className="font-medium text-slate-800">{product.category}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-600">Material</span>
                  <span className="font-medium text-slate-800">Handcrafted</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-600">Origin</span>
                  <span className="font-medium text-slate-800">{product.location}</span>
                </div>
              </div>
            </div>

            {/* Purchase Button */}
            <div className="pt-4">
              <FakePaymentButton product={product} />
            </div>

            {/* Artisan Story */}
            <div className="card-glass p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center text-white text-2xl font-bold shadow-glow">
                  {product.artisan.charAt(0)}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-800">Meet {product.artisan}</h3>
                  <p className="text-slate-600">{product.location}</p>
                </div>
              </div>
              <p className="text-slate-700 leading-relaxed">
                {product.story}
              </p>
              <div className="mt-6 pt-6 border-t border-white/20">
                <Link to="/about" className="text-indigo-600 hover:text-indigo-700 font-medium transition-colors">
                  Learn more about our artisans →
                </Link>
              </div>
            </div>

            {/* Shipping Info */}
            <div className="card-modern p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800">Free Shipping</h4>
                  <p className="text-sm text-slate-600">On orders over ₹1000</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800">Quality Guarantee</h4>
                  <p className="text-sm text-slate-600">30-day return policy</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-24">
          <h2 className="text-2xl font-bold text-slate-800 mb-8">You might also like</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products
              .filter(p => p.id !== product.id && p.category === product.category)
              .slice(0, 4)
              .map((relatedProduct) => (
                <Link key={relatedProduct.id} to={`/product/${relatedProduct.id}`} className="group">
                  <div className="card-modern overflow-hidden transform transition-all duration-300 hover:scale-105">
                    <div className="aspect-square bg-gradient-to-br from-slate-100 to-slate-200 bg-cover bg-center transition-transform duration-300 group-hover:scale-110" 
                         style={{ backgroundImage: `url(${relatedProduct.images[0]})` }} />
                    <div className="p-4">
                      <h3 className="font-medium text-slate-800 group-hover:text-indigo-600 transition-colors duration-200 mb-2">
                        {relatedProduct.name}
                      </h3>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-gradient">₹{relatedProduct.price}</span>
                        <span className="text-sm text-slate-600">By {relatedProduct.artisan}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProductDetail;


