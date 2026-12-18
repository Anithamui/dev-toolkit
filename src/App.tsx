import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import JsonFormatter from "./features/json-formatter/JsonFormatter";
import JsonCompare from "./features/json-compare/JsonCompare";
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="json-formatter" element={<JsonFormatter />} />
          <Route path="json-compare" element={<JsonCompare />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
