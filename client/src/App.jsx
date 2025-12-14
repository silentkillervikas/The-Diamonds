import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import AppRouter from "./router/AppRouter.jsx";
import useDarkMode from "./hooks/useDarkMode.js";

const App = () => {
  useDarkMode(); // syncs with system / localStorage

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <AppRouter />
      </main>
      <Footer />
    </div>
  );
};

export default App;
