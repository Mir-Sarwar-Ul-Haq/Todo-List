import { Navigate, Route, Routes } from "react-router-dom";
import TodoMain from "./pages/TodoMain";
import Completed from "./pages/Completed";
import Layout from "./layout/Layout";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout/>}>
          <Route index element={<TodoMain />} />
          <Route path="completed" element={<Completed />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
