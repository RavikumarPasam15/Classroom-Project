import React from "react";
import { BellIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import { FiSearch } from "react-icons/fi"; 
const MiddleContent = () => {
  return (
   <main className="flex-1 flex  min-h-screen">

      <div className="flex-1 p-3 bg-gradient-to-r from-blue-200 to-gray-50">

        <div className="mb-4">
    <h2 className="text-xl font-bold mb-2">Classroom</h2>
  <div className="flex items-center justify-between">
          <div className="relative w-full">
   
<FiSearch  style={{ position: "absolute",left: "12px", top: "50%", transform: "translateY(-50%)",
    color: "#9CA3AF", fontSize: "16px", 
  }}
/>
      <input  type="text"
        placeholder="Search..."
        className="w-90 pl-10 pr-3 py-2 rounded-lg border border-gray-300 bg-white shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
      />
    </div>

   <div className="flex items-center space-x-6 mr-9">
       <BellIcon className="w-6 h-6 text-gray-600 cursor-pointer hover:text-blue-600" />

              <EnvelopeIcon className="w-6 h-6 text-gray-600 cursor-pointer hover:text-blue-600" />
            </div>
          </div>
        </div>

        <div className="rounded-xl p-4">

          <div className="flex justify-center space-x-4 mb-2">

  <span className="bg-blue-700 text-white px-3 py-1 text-1xl rounded">

              Live Classroom
            </span>

 <span className="bg-pink-100 text-black px-3 py-1 text-1xl font-semibold rounded">

              Classroom

            </span>
          </div>

   <div className="flex justify-end mb-3 mr-30">

     <span className="font-bold text-2xl">
      <span className="text-red-600">E</span>
       <span className="text-black">Learn</span>
            </span>
          </div>
    <div className="flex justify-start">
            <select className="px-3 py-1 text-sm font-medium">
       <option>Video Call</option>
              <option>Whiteboard</option>
            </select>
          </div>

   <div className="border-3 w-140 h-80 border-blue-700 overflow-hidden relative">
   <img src="/images/vediocall.jpg"
   alt="Video" className="w-full h-80 object-cover"
            />
            
          </div>

          <div className="mt-4">
 <h3 className="font-bold text-lg">Math Chapter 2</h3>
            <p className="text-gray-600 text-sm mt-1">
   <strong>Probability Theory:
    </strong>
A math theory is a structured, logical system of definitions, axioms, and proven theorems that provide a framework for understanding a mathematical concept, 
like Group Theory or Number Theory. These theories offer a comprehensive way to analyze abstract structures and solve problems,
 ranging from the properties of numbers (Number Theory) to abstract algebraic structures (Algebra) or the study of shapes (Geometry).
            </p>
   </div>
        </div>
      </div>
    </main>
  );
};

export default MiddleContent;
