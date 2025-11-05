const HeroSection = () => {
  return (
    <section className="hero  text-white h-screen flex flex-col justify-center items-center text-center p-8">
      <h1 className="text-5xl font-bold mb-4">Welcome to Notes App</h1>
      <p className="text-xl mb-6">
        Your personal space for organizing thoughts and ideas
      </p>
      <a
        href="#features"
        className="bg-white text-rich-purple px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition duration-300"
      >
        Get Started
      </a>
    </section>
  );
};

export default HeroSection;

// src/components/Hero.js
