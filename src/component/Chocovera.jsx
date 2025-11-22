import React from "react";
import logo from '../Image/ya.png'; 


const ChocoVera = () => {
  
const BG_LIGHT = "#D2B48C";  
const LIQUID_BROWN = "#4A2E22";


  return (
    <div className="relative flex items-center justify-center py-20 min-h-screen overflow-hidden" style={{ backgroundColor: BG_LIGHT }}>

      {/* Irregular Jagged Flow Background */}
      <div 
        className="absolute top-0 left-0 w-full h-[55%] md:h-[60%]"
        style={{ 
          backgroundColor: LIQUID_BROWN,
          clipPath: 'polygon(0 0, 100% 0, 100% 75%, 90% 85%, 70% 70%, 50% 90%, 30% 75%, 15% 88%, 0 75%)',
          zIndex: 0, 
        }}
      />

      {/* Main Info Card */}
      <div className="bg-white rounded-3xl shadow-xl max-w-5xl w-full mx-6 lg:mx-auto p-10 relative z-10 border border-gray-100">
        
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
          
          {/* Logo and About Section */}
          <div className="md:w-2/3 flex flex-col items-start">
            
            {/* ChocoVera Logo */}
            <img
              src="https://chocovera.com/wp-content/uploads/2025/08/logo-chocovera-06-e1754833090223.png"
              alt="ChocoVera Logo"
              className="h-30 w-auto mb-4"
            />

            {/* Product Description */}
            <p className="text-[#6F3803] text-lg leading-relaxed font-medium mt-2 mb-5">
ChocoVera Food Industries is built on real Indian family expertise, not shortcuts. From our base in Kerala, we created the country’s first <strong>100% sugar-free chocolate spread</strong> with one simple rule: quality comes before everything. Every product is made with clean ingredients, consistent standards, and honest craftsmanship. Today, we export our chocolate worldwide through our own offices and trusted partners — growing steadily while staying true to the values we started with.            </p>
          </div>

          {/* Product Image Section */}
          <div className="md:w-1/3 flex justify-center md:justify-end">
            <img
              src={logo}
              alt="ChocoVera Product"
              className="w-full max-w-xs md:max-w-none" 
            />
          </div>
        </div>

        {/* Separator */}
        <hr className="my-10 border-[#6F3803]" />

        {/* Copyright */}
        <div className="text-center text-[#6F3803] font-semibold text-base">
          All rights reserved to ChocoVera© 2025
        </div>

      </div>
    </div>
  );
};

export default ChocoVera;
