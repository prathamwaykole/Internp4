import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function NavBar()
{
const [username,setUsername ] = useState(null);
useEffect( ()=>{
let un = localStorage.getItem("un");
if(un !== null)
	setUsername(un);
},[]);
return( 
<div className = "nav">
{(username === null)    && (<Link to = "/">Login</Link>)}
{(username === null)    && (<Link to = "/signup">SignUp</Link>)}
{(username === null)    && (<Link to = "/fp">ForgotPassword</Link>)}





{(username === null)    && (<Link to = "/home">Home</Link>)}
{(username === null)    && (<Link to = "/aboutus">AboutUs</Link>)}
{(username === null)    && (<Link to = "/cp">ChangePassword</Link>)}
{(username === null)    && (<Link to = "/do">Doubt</Link>)}
</div>
);
}
export default NavBar;