import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

let Login = ()=>{

    let takeDate = JSON.parse( localStorage.getItem("newtodo")) || [];
    let [logData, setLogData] = useState({username:"",password:""})
    let handleInput = (e)=>{
        setLogData({...logData, [e.target.name]: e.target.value})
    }
    let navigate = useNavigate();
    let handleLogin = ()=>{

        let test = takeDate.find((elem)=>{
            return elem.email === logData.username && elem.password === logData.password
        })
        if(test){
            navigate(`/welcome/${test.id}`)
        }
        else{
            alert("Error")
        }  
    }
    return <>
        <div>
            <input type="text" placeholder="Enter Username" name="username" value={logData.username} onChange={handleInput} />
            <input type="text" placeholder="Enter Password" name="password" value={logData.password} onChange={handleInput}/>
            <button onClick={handleLogin}>Login</button>
        </div>
    </>
}
export default Login;