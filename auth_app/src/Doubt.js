import { useRef , useState } from "react";
import axios from "axios";

function Doubt()
{ 
const rName = useRef();
const rPhone = useRef();
const rQuery = useRef();

const [name,setName] = useState("");
const [phone,setPhone] = useState("");
const [query,setQuery] = useState("");
const [msg,setMsg] = useState("");

const hName = (event) => {setName(event.target.value);}
const hPhone = (event) => {setPhone(event.target.value);}
const hQuery = (event) => {setQuery(event.target.value);} 

const se = (event) =>{
event.preventDefault();
let data = {name,phone,query};
let url = "https://enquirynew-1.onrender.com/se";
axios.post(url,data)
.then(res =>{
setMsg("We will get back to you");
setName("");
setPhone("");
setQuery("");
rName.current.focus();
})
.catch(err =>{
setMsg("issue" + err );
});
}
return(
<>
<center>
<h1>Doubt Form</h1>
<form onSubmit = {se}>
<input type = "text" placeholder = "Enter Name" ref = {rName} onChange ={hName} value = {name}/>
<br/><br/>
<input type = "number" placeholder = "Enter the Phone Number" ref = {rPhone} onChange = {hPhone} value ={phone} />
<br/><br/>
<textarea placeholder = "Enter Query" row ={3} cols = {30}  ref ={rQuery} onChange = {hQuery} value = {query} />
<br/><br/>
< input type ="submit" />
</form>
<h2> {msg} </h2>
</center>
</>
);
}
export default Doubt;