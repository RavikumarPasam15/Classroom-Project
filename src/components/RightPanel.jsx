import React from "react";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";

const RightPanel = () => {
  return (
    <aside className="w-80 bg-white h-screen p-4">

      <div className="flex items-center space-x-4 mb-8">

        <img src="/images/avatars.png" alt="profile"
          className="w-15 h-15 rounded-full"
        />
        <div>
   <p className="font-semibold">Ravikumar</p>
       <p className="text-gray-500 text-sm">Employee</p>
        </div>
      </div>

      <h4 className="font-bold mb-10">Recorded videos</h4>
      <div className="space-y-1.5">
     <div className="p-2 border rounded-lg flex justify-between items-center hover:bg-gray-100">
     <span className="flex items-center space-x-2">
    <PlayCircleOutlineIcon color="action" />
       <span>Math chapter 1</span>
          </span>
          <span className="text-sm text-gray-500">1 hr 30 mins</span>
        </div>

        <div className="p-2 border rounded-lg flex justify-between items-center bg-blue-100 border-blue-400">
     <span className="flex items-center space-x-2">
            <PlayCircleOutlineIcon color="action" />
            <span>Math chapter 2</span>
     </span>
          <span className="text-sm text-gray-500">1 hr 30 mins</span>
        </div>

        <div className="p-2 border rounded-lg flex justify-between items-center hover:bg-gray-100">
       <span className="flex items-center space-x-2">
            <PlayCircleOutlineIcon color="action" />
            <span>Math chapter 3</span>
   </span>
          <span className="text-sm text-gray-500">1 hr 30 mins</span>
        </div>
 <div className="p-2 border rounded-lg flex justify-between items-center hover:bg-gray-100">
      <span className="flex items-center space-x-2">
            <PlayCircleOutlineIcon color="action" />
     <span>Math chapter 4</span>
          </span>
          <span className="text-sm text-gray-500">1 hr 30 mins</span>
        </div>
   <div className="p-2 border rounded-lg flex justify-between items-center hover:bg-gray-100">
          <span className="flex items-center space-x-2">
            <PlayCircleOutlineIcon color="action" />
     <span>
      Math chapter 5

     </span>
          </span>
          <span className="text-sm text-gray-500">
            1 hr 30 mins
            </span>
        </div> 
        
    <div className="p-2 border rounded-lg flex justify-between items-center hover:bg-gray-100">
          <span className="flex items-center space-x-2">

 <PlayCircleOutlineIcon color="action" />
            <span>Math chapter 6</span>
      </span>
          <span className="text-sm text-gray-500">
            1 hr 30 mins

          </span>
        </div> 

  <div className="p-2 border rounded-lg flex justify-between items-center hover:bg-gray-100">
          <span className="flex items-center space-x-2">
     <PlayCircleOutlineIcon color="action" />
            <span>Math chapter 7

            </span>
          </span>
          <span className="text-sm text-gray-500">1 hr 30 mins</span>
        </div> 
        
  <div className="p-2 border rounded-lg flex justify-between items-center hover:bg-gray-100">

          <span className="flex items-center space-x-2">
            <PlayCircleOutlineIcon color="action" />
      <span>Math chapter 8

      </span>
          </span>
          <span className="text-sm text-gray-500">1 hr 30 mins</span>
        </div>
         <div className="p-2 border rounded-lg flex justify-between items-center hover:bg-gray-100">
          <span className="flex items-center space-x-2">

            <PlayCircleOutlineIcon color="action" />
            <span>Math chapter 9</span>
          </span>
          <span className="text-sm text-gray-500">1 hr 30 mins</span>
        </div> 
        <div className="p-2 border rounded-lg flex justify-between items-center hover:bg-gray-100">
          <span className="flex items-center space-x-2">
            <PlayCircleOutlineIcon color="action" />
            <span>Math chapter 10</span>
          </span>
          <span className="text-sm text-gray-500">1 hr 30 mins</span>
        </div> 
              </div>

      <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
        Open Course material
      </button>
    </aside>
  );
};

export default RightPanel;
