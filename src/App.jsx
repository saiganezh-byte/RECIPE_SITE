import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";

import RecipeDetail from "./pages/RecipeDetails"; 

function App() {
  return (
    <BrowserRouter>
    
      <div className=" bg-gray-50 text-gray-900 font-sans">
        
        
        <Navbar /> 

        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/recipe/:id" element={<RecipeDetail />} />
        </Routes>
        
      </div>
    </BrowserRouter>
  );
}

export default App;