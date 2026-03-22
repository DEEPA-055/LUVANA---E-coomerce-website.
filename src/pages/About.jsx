import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  const stats = [
    { number: "500+", label: "Artisans Connected", icon: "👥" },
    { number: "50+", label: "Countries Represented", icon: "🌍" },
    { number: "1000+", label: "Products Listed", icon: "✨" },
    { number: "10K+", label: "Happy Customers", icon: "😊" }
  ];

  const values = [
    {
      icon: "🤝",
      title: "Artisan Empowerment",
      description: "We curate verified listings, ensure fair pricing, and spotlight the people behind the craft."
    },
    {
      icon: "🏛️",
      title: "Cultural Preservation",
      description: "By promoting traditional techniques, we help sustain centuries-old knowledge for future generations."
    },
    {
      icon: "🌱",
      title: "Sustainable Impact",
      description: "Every purchase supports sustainable livelihoods and helps preserve cultural heritage."
    },
    {
      icon: "🔗",
      title: "Global Connection",
      description: "Bridging the gap between local artisans and global markets through technology and storytelling."
    }
  ];

  const team = [
    {
      name: "Priya Sharma",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      bio: "Former UN consultant passionate about economic empowerment through cultural preservation."
    },
    {
      name: "Rajiv Patel",
      role: "Head of Operations",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      bio: "Supply chain expert with 15+ years experience in fair trade and sustainable commerce."
    },
    {
      name: "Anjali Desai",
      role: "Creative Director",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      bio: "Designer and storyteller focused on amplifying artisan voices and cultural narratives."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-pink-400/20 to-rose-400/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="relative container-px container-max py-24 text-center">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight text-gradient text-shadow mb-8">
            About ArtisanConnect
          </h1>
          <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed mb-12">
            Our mission is to empower artisans by connecting them to global markets while preserving cultural heritage. 
            We believe every handcrafted piece carries a story worth telling.
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">{stat.icon}</div>
                <div className="text-3xl font-bold text-gradient mb-2">{stat.number}</div>
                <div className="text-slate-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="container-px container-max py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800">Our Mission</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              We're building a world where every artisan has access to global markets, every customer discovers 
              authentic cultural treasures, and every purchase makes a meaningful impact on communities worldwide.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              Through our platform, we're not just selling products – we're preserving traditions, supporting 
              livelihoods, and creating connections that transcend borders.
            </p>
            <Link to="/shop" className="btn-primary inline-flex">
              Explore Our Products
            </Link>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 p-1 shadow-glow-lg">
              <div className="w-full h-full rounded-[23px] bg-[url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop')] bg-cover bg-center"></div>
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-r from-pink-400 to-rose-500 rounded-2xl shadow-glow animate-float flex items-center justify-center">
              <span className="text-white text-3xl">🎨</span>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="container-px container-max py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-6">Our Core Values</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            These principles guide everything we do, from how we work with artisans to how we serve our customers.
          </p>
        </div>
        
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <div key={index} className="card-glass p-8 text-center group hover:scale-105 transition-transform duration-300">
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">{value.icon}</div>
              <h3 className="text-xl font-semibold text-slate-800 mb-4">{value.title}</h3>
              <p className="text-slate-600 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Story Section */}
      <section className="container-px container-max py-20">
        <div className="card-glass p-12 sm:p-16 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-8">Our Story</h2>
          <div className="max-w-4xl mx-auto space-y-6 text-lg text-slate-700 leading-relaxed">
            <p>
              ArtisanConnect was born from a simple observation: the world's most beautiful crafts were often 
              hidden in remote villages, while global markets craved authentic, meaningful products.
            </p>
            <p>
              What started as a small initiative to help a few local artisans has grown into a global platform 
              connecting thousands of skilled craftspeople with customers who appreciate the story behind every piece.
            </p>
            <p>
              Today, we're proud to have facilitated millions of dollars in sales for artisans while preserving 
              countless cultural traditions and techniques for future generations.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="container-px container-max py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-6">Meet Our Team</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            The passionate individuals behind ArtisanConnect, dedicated to making a difference in the world.
          </p>
        </div>
        
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, index) => (
            <div key={index} className="card-modern p-8 text-center group hover:scale-105 transition-transform duration-300">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden shadow-soft">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">{member.name}</h3>
              <p className="text-indigo-600 font-medium mb-4">{member.role}</p>
              <p className="text-slate-600 leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container-px container-max pb-24">
        <div className="relative overflow-hidden rounded-3xl gradient-primary text-white p-12 sm:p-16 shadow-glow-lg">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">Join Us in Making a Difference</h2>
            <p className="text-xl text-white/90 leading-relaxed mb-8">
              Every purchase you make supports artisan livelihoods and helps preserve cultural heritage. 
              Start your journey with us today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/shop" className="btn-secondary bg-white/20 hover:bg-white/30 text-white border-white/30">
                Start Shopping
              </Link>
              <Link to="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-indigo-600">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;


