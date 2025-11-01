import logo from './logo.svg';
import './App.css';
import Login from "./Login";
import SignUp from "./SignUp";
import Home from  "./Home";
import AboutUs from "./AboutUs";
import Doubt from "./Doubt";
import ChangePassword from "./ChangePassword";
import ForgotPassword from "./ForgotPassword";
import { BrowserRouter , Routes , Route } from "react-router-dom";

function App() {
  return (
<BrowserRouter>
<Routes>
<Route path = "/"  element = {<Login/>} />
<Route path = "/signup" element = {<SignUp/>} />
<Route path = "/home" element = {<Home/>} />
<Route path = "/aboutus" element = {<AboutUs/>} />
<Route path = "/fp" element = {<ForgotPassword/>} />
<Route path = "cp" element = {<ChangePassword/>} />
<Route path = "do" element = {<Doubt/>} />
<Route path = "*" element = {<Login/>} />
</Routes>
</BrowserRouter>
    );
}

export default App;
