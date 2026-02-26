import { Route, Routes } from "react-router-dom";
import Test2 from "./pages/test2";
import Test3 from "./pages/test3";
import HomePage from "./pages/home";
import AdminPage from "./pages/admin";
import LoginPage from "./pages/login";
export default function App() {


  return (
  <div className="w-full h-screen">
    <Routes>
      <Route path="/" element={<HomePage/>}/>
      <Route path="/test2" element={<Test2/>}/>
      <Route path="/test3" element={<Test3/>}/>
      <Route path="/admin/*" element={<AdminPage/>}/>
      <Route path="/login" element={<LoginPage/>}/>
    </Routes>
  </div>
  );
}

