import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

let getLocalData = ()=>{
    let list = localStorage.getItem("newtodo")
    if(list){
        return JSON.parse(list)
    }
    else{
        return []
    }
}
let Registration = ()=>{
    let initial = {name:"", age:"",email:"", city:"", contact:"", password:""}
    let [inputValue, setInputValue] = useState(initial)
    let [storeData, setStoreData] = useState(getLocalData());
    let handleInput = (e)=>{
        if(e.target.name==="name" && !/^[A-Za-z ]*$/.test(e.target.value)){return;}
        if(e.target.name==='age' && !/^\d*$/.test(e.target.value)){return;}
        if(e.target.name==="city" && !/^[A-Za-z ]*$/.test(e.target.value)){return;}
        if(e.target.name === 'contact' && !/^\d*$/.test(e.target.value)){return;}
        setInputValue({...inputValue, [e.target.name]:e.target.value})
    }
    let navigate = useNavigate();
    let handleSubmit = (e)=>{
        e.preventDefault();
        if(inputValue.contact.length!==10){
            alert('Contact number should be 10 digit')
            return;
        }
        let newData = {
            id: Date.now(),
            name: inputValue.name,
            age: inputValue.age,
            email: inputValue.email,
            city: inputValue.city,
            contact: inputValue.contact,
            password: inputValue.password,
        }
        setStoreData([...storeData, newData])
        navigate(`/welcome/${newData.id}`)
        setInputValue(initial)
    }
    useEffect(()=>{
        localStorage.setItem("newtodo", JSON.stringify(storeData))
        console.log(storeData)
    },[storeData])

    return <>
        <form onSubmit={handleSubmit} >
            <h1>New User Registration Form</h1>
            <input type="text" placeholder="Name" name="name" value={inputValue.name} onChange={handleInput} />
            <input type="text" placeholder="Age" name="age" value={inputValue.age} onChange={handleInput} />
            <input type="email" placeholder="Email" name="email" value={inputValue.email} onChange={handleInput} />
            <input type="text" placeholder="City" name="city" value={inputValue.city} onChange={handleInput} />
            <input type="text" placeholder="Contact" name="contact" value={inputValue.contact} onChange={handleInput} />
            <input type="text" placeholder="Password" name="password" value={inputValue.password} onChange={handleInput} />
            <button>Submit</button>
            {/* <button><NavLink to={`/welcome/${storeData.id}`} >Submit</NavLink> </button> */}
        </form>
    </>
}
export default Registration;