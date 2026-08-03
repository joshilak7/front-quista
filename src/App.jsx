import React, { useEffect, useState } from "react";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/Approutes";
import Navbar from "./components/Navbar";

const App = () => {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <BrowserRouter>
      <div>
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 pt-28 pb-10 sm:px-6 lg:px-8">
          <AppRoutes />
        </main>
      </div>
    </BrowserRouter>
  );
};

export default App;
