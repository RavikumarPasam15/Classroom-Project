import React from "react";
import Sidebar from "./components/SideBar";
import MiddleContent from "./components/MiddleContent";
import RightPanel from "./components/RightPanel";

function App() {
  return (
    <div style={{ minHeight: "100vh",   padding: "20px",   backgroundColor: "#f3f4f6",
        boxSizing: "border-box", 
      }}
    >
      <div

style={{ display: "flex", gap: "20px",  borderRadius: "15px",   
          backgroundColor: "#ffffff",
        }}
      >

  <Sidebar />
       <MiddleContent />
        <RightPanel />
      </div>
    </div>
  );
}

export default App;
