import React, { useEffect } from 'react';

const App = () => {
  useEffect(() => {
    // Simulate real-time AI suggestions
    const suggestions = [
      "Try using a gradient background for better visual appeal",
      "Consider adding micro-interactions to improve user engagement",
      "Your color contrast ratio could be improved for accessibility",
      "Add a loading animation to enhance perceived performance",
      "Consider implementing dark mode for better user experience"
    ];
    
    // Simulate AI suggestions appearing
    setTimeout(() => {
      const suggestion = suggestions[Math.floor(Math.random() * suggestions.length)];
      if (confirm(`💡 AI Suggestion: ${suggestion}\n\nWould you like to implement this?`)) {
        alert("Great choice! This improvement has been added to your design.");
      }
    }, 3000);
  }, []);

  return (
    <div className="bg-black text-white font-sans">
      <header className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-800">
        <title>PeanechCodingHub - AI-Powered Design Platform</title>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
        <script src="https://kit.fontawesome.com/881ecab7f7.js" crossorigin="anonymous"></script>
        <style jsx global>{`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
            100% { transform: translateY(0px); }
          }
          .animate-float {
            animation: float 3s ease-in-out infinite;
          }
          .gradient-text {
            background: linear-gradient(90deg, #6366f1 0%, #8b5cf6 50%, #d946ef 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          .hover-scale:hover {
            transform: scale(1.03);
            transition: all 0.3s ease;
          }
          .glass-effect {
            backdrop-filter: blur(12px);
            background: rgba(255, 255, 255, 0.08);
            border: 1px solid rgba(255, 255, 255, 0.1);
          }
          .card-hover:hover {
            transform: translateY(-8px);
            transition: all 0.3s ease;
          }
        `}</style>
      </header>

      {/* Hot Promotion Bar */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white text-center py-2 text-sm font-medium">
        <div className="container mx-auto">
          🚀 <span className="animate-pulse">HOT PROMOTION:</span> Get 3 months of Pro AI features FREE when you sign up today!
        </div>
      </div>

      {/* Header */}
      <header className="border-b border-gray-800">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo and Brand */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">P</span>
              </div>
              <div>
                <h1 className="text-xl font-bold">Peanech<span className="gradient-text">CodingHub</span></h1>
                <p className="text-xs text-gray-400">AI-Powered Design Platform</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-white hover:text-purple-400 transition-colors font-medium">Home</a>
              <a href="#" className="text-gray-300 hover:text-purple-400 transition-colors">Library</a>
              <a href="#" className="text-gray-300 hover:text-purple-400 transition-colors">Pricing</a>
              <a href="#" className="text-gray-300 hover:text-purple-400 transition-colors">Tutorial</a>
            </nav>

            {/* Login/Signup */}
            <div className="flex items-center space-x-4">
              <button className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Login</button>
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-6 py-2 rounded-lg text-white font-medium transition-all text-sm">
                Sign Up Free
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-pink-900/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute top-40 right-20 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="container mx-auto px-6 py-20 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              AI-Powered
              <span className="gradient-text block">Design & Coding</span>
              Platform
            </h1>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed">
              Transform your vision into full-fledged product designs in no time. 
              PeanechCodingHub puts the power of an entire design crew at your command.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-8 py-4 rounded-xl text-white font-semibold text-lg transition-all transform hover:scale-105">
                Start Designing Free
              </button>
              <button className="border border-gray-600 hover:border-purple-500 px-8 py-4 rounded-xl text-white font-semibold text-lg transition-all hover:bg-white/5">
                Watch Demo Video
              </button>
            </div>

            <div className="bg-gray-900/50 glass-effect rounded-2xl p-1 backdrop-blur-sm border border-gray-700">
              <div className="rounded-xl overflow-hidden">
                <img src="https://placehold.co/1200x600/1a1a1a/666666?text=PeanechCodingHub+AI+Design+Interface" 
                     alt="PeanechCodingHub Interface" 
                     className="w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Features Section */}
      <section className="py-20 bg-gray-900/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">AI-Powered <span className="gradient-text">Smart Features</span></h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our intelligent AI system handles the heavy lifting so you can focus on creativity and innovation
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Smart Timing */}
            <div className="card-hover bg-gray-900/50 glass-effect rounded-2xl p-8 border border-gray-700 hover:border-purple-500/50 transition-all">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6">
                <i className="fas fa-clock text-white text-xl"></i>
              </div>
              <h3 className="text-2xl font-bold mb-4">Smart Timing</h3>
              <p className="text-gray-300 mb-4">
                Send emails at the perfect moment based on each design's time zone and user behavior using our intelligent delivery system.
              </p>
              <ul className="text-sm text-gray-400 space-y-2">
                <li className="flex items-center"><i className="fas fa-check text-green-400 mr-2"></i> Time zone optimization</li>
                <li className="flex items-center"><i className="fas fa-check text-green-400 mr-2"></i> Behavior-based scheduling</li>
                <li className="flex items-center"><i className="fas fa-check text-green-400 mr-2"></i> Performance analytics</li>
              </ul>
            </div>

            {/* AI Lead Designing */}
            <div className="card-hover bg-gray-900/50 glass-effect rounded-2xl p-8 border border-gray-700 hover:border-purple-500/50 transition-all">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-6">
                <i className="fas fa-robot text-white text-xl"></i>
              </div>
              <h3 className="text-2xl font-bold mb-4">AI Lead Generation</h3>
              <p className="text-gray-300 mb-4">
                Automatically identify high-potential leads and seamlessly connect them to your coding hub with intelligent matching.
              </p>
              <ul className="text-sm text-gray-400 space-y-2">
                <li className="flex items-center"><i className="fas fa-check text-green-400 mr-2"></i> Lead scoring system</li>
                <li className="flex items-center"><i className="fas fa-check text-green-400 mr-2"></i> Automatic qualification</li>
                <li className="flex items-center"><i className="fas fa-check text-green-400 mr-2"></i> Seamless integration</li>
              </ul>
            </div>

            {/* Real-Time Suggestions */}
            <div className="card-hover bg-gray-900/50 glass-effect rounded-2xl p-8 border border-gray-700 hover:border-purple-500/50 transition-all">
              <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mb-6">
                <i className="fas fa-lightbulb text-white text-xl"></i>
              </div>
              <h3 className="text-2xl font-bold mb-4">Real-Time AI Suggestions</h3>
              <p className="text-gray-300 mb-4">
                Get AI-driven recommendations to improve open rates, replies, and conversions in real-time as you design.
              </p>
              <ul className="text-sm text-gray-400 space-y-2">
                <li className="flex items-center"><i className="fas fa-check text-green-400 mr-2"></i> Live optimization</li>
                <li className="flex items-center"><i className="fas fa-check text-green-400 mr-2"></i> Conversion analytics</li>
                <li className="flex items-center"><i className="fas fa-check text-green-400 mr-2"></i> A/B testing insights</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How <span className="gradient-text">PeanechCodingHub</span> Works</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              From concept to completion in just a few simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold mb-3">Describe Your Vision</h3>
              <p className="text-gray-400">
                Tell our AI what you want to create with simple text descriptions or rough sketches.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold mb-3">AI Generates Prototypes</h3>
              <p className="text-gray-400">
                Our AI creates multiple design options and interactive prototypes in seconds.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold mb-3">Refine with AI</h3>
              <p className="text-gray-400">
                Get real-time suggestions and refine your design with AI-powered recommendations.
              </p>
            </div>

            {/* Step 4 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                4
              </div>
              <h3 className="text-xl font-semibold mb-3">Export & Deploy</h3>
              <p className="text-gray-400">
                Export clean code and deploy your fully functional product with one click.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20 bg-gray-900/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Powerful <span className="gradient-text">Tech Stack</span></h2>
            <p className="text-xl text-gray-300">
              Built with the latest technologies for maximum performance and security
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-gray-900/50 glass-effect rounded-2xl p-8 border border-gray-700">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center mb-6 mx-auto">
                <i className="fab fa-php text-white text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-center mb-4">PHP 8.3.x</h3>
              <p className="text-gray-300 text-center">
                Cutting-edge backend technology for lightning-fast performance and reliability.
              </p>
            </div>

            <div className="bg-gray-900/50 glass-effect rounded-2xl p-8 border border-gray-700">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center mb-6 mx-auto">
                <i className="fas fa-database text-white text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-center mb-4">PDO MySQL</h3>
              <p className="text-gray-300 text-center">
                Secure database interactions with prepared statements and robust data protection.
              </p>
            </div>

            <div className="bg-gray-900/50 glass-effect rounded-2xl p-8 border border-gray-700">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center mb-6 mx-auto">
                <i className="fas fa-code text-white text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-center mb-4">Tailwind CSS</h3>
              <p className="text-gray-300 text-center">
                Modern, responsive styling with a futuristic design language.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 glass-effect rounded-3xl p-12 text-center border border-purple-500/30">
            <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Ideas?</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Join thousands of developers and designers who are already using PeanechCodingHub 
              to create amazing products faster than ever before.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-10 py-4 rounded-xl text-white font-semibold text-lg transition-all transform hover:scale-105 w-full sm:w-auto">
                Start Your Free Trial
              </button>
              <button className="border border-gray-600 hover:border-purple-500 px-10 py-4 rounded-xl text-white font-semibold text-lg transition-all hover:bg-white/5 w-full sm:w-auto">
                Schedule a Demo
              </button>
            </div>
            
            <p className="text-sm text-gray-400 mt-6">
              No credit card required • 14-day free trial • Cancel anytime
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">P</span>
                </div>
                <div>
                  <h3 className="font-bold">Peanech<span className="gradient-text">CodingHub</span></h3>
                  <p className="text-sm text-gray-400">AI Design Platform</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                The future of design and development, powered by artificial intelligence.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Templates</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Tutorials</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400">© 2024 PeanechCodingHub. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><i className="fab fa-twitter"></i></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><i className="fab fa-github"></i></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><i className="fab fa-linkedin"></i></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><i className="fab fa-youtube"></i></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;