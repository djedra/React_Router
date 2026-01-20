import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Menu from "./components/Menu/Menu";

const pages = import.meta.glob("./pages/*.jsx", { eager: true });

const pageComponents = {
  "/": pages["./pages/HomePage.jsx"].default,
  "/drift": pages["./pages/DriftPage.jsx"].default,
  "/timeattack": pages["./pages/TimeAttackPage.jsx"].default,
  "/forza": pages["./pages/ForzaPage.jsx"].default,
};

export default function App() {
  return (
    <Router>
      <div>
        <Menu />
        <div className="page">
          <Routes>
            {Object.entries(pageComponents).map(([path, Component]) => ( // eslint-disable-line no-unused-vars
              <Route key={path} path={path} element={<Component />} />
            ))}
          </Routes>
        </div>
      </div>
    </Router>
  );
}