import { Outlet } from "react-router-dom";
import Footer from "./Componenets/Footer";
import Header from "./Componenets/Header";

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <div className="d-flex flex-grow-1 justify-content-center align-items-center">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

export default App;
