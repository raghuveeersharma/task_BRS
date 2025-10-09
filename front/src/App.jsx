import { Route, Routes } from "react-router";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Protected from "./pages/Protected";
import ProtectorComponent from "./components/ProtectorComponent";
const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route element={<ProtectorComponent />}>
          <Route path="/protector" element={<Protected  />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
