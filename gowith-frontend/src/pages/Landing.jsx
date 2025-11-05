import { Users, Calendar, MapPin, Hash, Search, UserPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import React from 'react';

function Landing() {
  const navigate = useNavigate();
  // ===== CUSTOMIZE YOUR CONTENT HERE =====
  const content = {
    brandName: "GoWith",
    tagline: "Find Your Event Companion",
    heroTitle: "Never Miss an Event Because You're Going Alone",
    heroDescription: "Connect with like-minded people who share your interests. Whether it's concerts, movies, trekking, or stargazing - find companions for experiences your friends might not enjoy.",
    
    features: [
      {
        icon: Calendar,
        title: "Create Events",
        description: "Post events you want to attend and find others interested"
      },
      {
        icon: Search,
        title: "Discover Activities",
        description: "Browse events by hashtags, location, and interests"
      },
      {
        icon: Users,
        title: "Connect & Join",
        description: "Meet people who share your passion for unique experiences"
      }
    ],

    howItWorks: [
      "Create an account and set up your profile",
      "Post an event or browse existing ones",
      "Connect with interested participants",
      "Attend the event together and make new friends"
    ]
  };
  // ===== END OF CUSTOMIZATION =====

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900">
                {content.brandName}
              </span>
            </div>

            {/* Navigation Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">
                How It Works
              </a>
              <a href="#about" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">
                About Us
              </a>
            </div>

            {/* Get Started Button */}
            <button className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors" onClick={() => navigate('/signup')}> 
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="inline-block">
                <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
                  {content.tagline}
                </span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                {content.heroTitle}
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                {content.heroDescription}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors shadow-lg">
                  Create Event
                </button>
                <button className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors">
                  Browse Events
                </button>
              </div>

              {/* Already a Member */}
              <div className="pt-4 border-t border-gray-200">
                <p className="text-gray-600 mb-3">Already a member?</p>
                <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors underline" onClick={() => navigate('/signin')}>
                  Sign In →
                </button>
              </div>
            </div>

            {/* Right Image Grid */}
            <div className="grid grid-cols-2 gap-4">
              {/* Concert Image */}
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl p-8 h-64 flex flex-col justify-between">
                  <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Concert Night</h3>
                    <p className="text-sm text-gray-600">3 people interested</p>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-2xl p-8 h-48 flex flex-col justify-between">
                  <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">City Trek</h3>
                    <p className="text-sm text-gray-600">5 going</p>
                  </div>
                </div>
              </div>

              {/* Movie & Stargazing Images */}
              <div className="space-y-4 pt-8">
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl p-8 h-48 flex flex-col justify-between">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Indie Movie</h3>
                    <p className="text-sm text-gray-600">2 spots left</p>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl p-8 h-64 flex flex-col justify-between">
                  <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center">
                    <Hash className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Stargazing</h3>
                    <p className="text-sm text-gray-600">4 enthusiasts</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How GoWith Works</h2>
            <p className="text-xl text-gray-600">Simple steps to find your perfect event companion</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {content.features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow">
                  <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Steps */}
      <section id="how-it-works" className="py-20 bg-blue-50">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Get Started in Minutes</h2>
            <p className="text-xl text-gray-600">Four simple steps to your next adventure</p>
          </div>

          <div className="space-y-6">
            {content.howItWorks.map((step, index) => (
              <div key={index} className="flex items-start space-x-6 bg-white rounded-xl p-6 shadow-sm">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-lg">{index + 1}</span>
                </div>
                <p className="text-lg text-gray-700 pt-2">{step}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-blue-600 text-white px-10 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors shadow-lg" onClick={() => navigate('/signup')}>
              Join GoWith Today
            </button>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-8">
              <div className="text-5xl font-bold text-blue-600 mb-2">500+</div>
              <p className="text-gray-600 text-lg">Events Created</p>
            </div>
            <div className="p-8">
              <div className="text-5xl font-bold text-blue-600 mb-2">1000+</div>
              <p className="text-gray-600 text-lg">Active Users</p>
            </div>
            <div className="p-8">
              <div className="text-5xl font-bold text-blue-600 mb-2">50+</div>
              <p className="text-gray-600 text-lg">Cities Covered</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Find Your Event Buddy?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of people discovering new experiences together
          </p>
          <button className="bg-white text-blue-600 px-10 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-xl" onClick={() => navigate('/signup')}>
            Sign Up Now - It's Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-8">
            {/* Brand Section */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">{content.brandName}</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Connecting people through shared interests and experiences. Never attend an event alone again.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold mb-4 text-lg">Quick Links</h3>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-semibold mb-4 text-lg">Contact</h3>
              <ul className="space-y-3 text-gray-400">
                <li><a href="mailto:support@gowith.com" className="hover:text-white transition-colors">support@gowith.com</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2024 GoWith. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Landing;