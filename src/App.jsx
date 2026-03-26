import { BrowserRouter, Route, Router, Routes } from "react-router-dom";
import "./App.css";
import Body from "./components/Body";

import UserCard from "./components/UserCard";
import UserProvider from "./components/UserProvider";
function App() {
  return (
    <UserProvider >
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Body />} />
          <Route path="/user/:userId" element={<UserCard />} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;
