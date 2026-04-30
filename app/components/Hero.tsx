export function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-gradient-to-br from-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100/20 to-purple-100/20"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Content */}
          <div className="animate-fade-in-left">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Saurav. 
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-purple-600 font-medium mb-4">
              Backend Developer to AI Developer
            </p>
            <p className="text-lg text-gray-600 mb-8 max-w-lg">
              I create beautiful, functional, and user-centered digital
              experiences that bring ideas to life through code and design.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-full hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-blue-600 text-blue-600 font-medium rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300"
              >
                Get In Touch
              </a>
            </div>
          </div>

          {/* Floating Elements */}
          <div className="relative animate-fade-in-right">
            <div className="w-80 h-80 mx-auto relative">
              <div className="absolute top-8 left-8 w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg animate-float">
                <i className="fas fa-code"></i>
              </div>
              <div
                className="absolute top-4 right-12 w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg animate-float"
                style={{ animationDelay: "0.5s" }}
              >
                <i className="fas fa-laptop"></i>
              </div>
              <div
                className="absolute bottom-16 left-12 w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg animate-float"
                style={{ animationDelay: "1s" }}
              >
                <i className="fas fa-mobile-alt"></i>
              </div>
              <div
                className="absolute bottom-8 right-8 w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg animate-float"
                style={{ animationDelay: "1.5s" }}
              >
                <i className="fas fa-database"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-1 h-8 bg-blue-600 relative">
          <div className="absolute bottom-0 -left-1 w-3 h-3 border-r-2 border-b-2 border-blue-600 transform rotate-45"></div>
        </div>
      </div>
    </section>
  );
}
