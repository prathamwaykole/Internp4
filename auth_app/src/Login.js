import NavBar from "./NavBar";
import {useState,useRef} from "react";
import {getAuth , signInWithEmailAndPassword} from "firebase/auth";
import {useNavigate} from "react-router-dom";
import app from "./Firebase";
function Login()
{

const nav = useNavigate();

const rUsername = useRef();
const rPassword = useRef();


const[username,setUsername] = useState("");
const[password,setPassword] = useState("");
const[msg,setMsg] = useState("");

const hUsername = (event) => { setUsername(event.target.value);}
const hPassword = (event) => {setPassword(event.target.value);}

const save = (event) =>{
event.preventDefault();
const auth = getAuth();
signInWithEmailAndPassword(auth,username,password)
.then(res=>{
localStorage.setItem("un",username);
nav("/home");
})
.catch(err=>{
setMsg("issue" + err );
});
}
return(
<>
<center>
<NavBar/>
<h1>Login Page</h1>
<form onSubmit = { save } >
<input type = "email" placeholder = "Enter your Email Address" ref = {rUsername} onChange = {hUsername} value = {username} />
<br/><br/>
<input type = "password" placeholder = "Enter your Password" ref = {rPassword} onChange = {hPassword} value = {password} />
<br/><br/>
<input type = "submit" value = "Login" />
</form>
<h2> {msg} </h2>
</center>
</>
);
}
export default Login;