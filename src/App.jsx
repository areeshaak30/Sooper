import Home from "./pages/Home";
import Menu from "./pages/Menu";
import AboutUs from "./pages/AboutUs";
import LayoutWrapper from "./layout/LayoutWrapper";

function App() {
  return (
    <>
      <LayoutWrapper>
        <Home />
        <Menu />
        <AboutUs />
      </LayoutWrapper>
    </>
  );
}

export default App;
