import React, { useEffect, useState } from "react";
import AppRoutes from "./routes/Approutes";

const App = () => {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <div>
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <AppRoutes />
      </main>
    </div>
  );
};

export default App;
