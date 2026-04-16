import React from "react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="bg-linear-to-tr from-blue-600 to-purple-600 text-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-4xl md:text-6xl font-bold mb-7 mt-10  ">
              Latest Electronics at Best Prices
            </h1>

            <p className="text-xl mb-6 text-blue-100">
              Discover cutting-edge technology with unbeatable deals on
              smartphones, laptops and more
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-white text-blue-600   hover:bg-blue-500 hover:text-white">
                Shop Now
              </Button>

              <Button className="border border-white text-white hover:bg-white hover:text-blue-600 bg-transparent transition-all duration-300 ease-in-out ">
                View Details
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <img
              src="/Ekart-hero1.png"
              alt="hero"
              className="w-full max-w-md mx-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
