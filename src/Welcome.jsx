import { NavLink, useParams } from "react-router-dom";
import Todo from "./Todo";

let Welcome = ()=>{
    let {id} = useParams();

    let view = JSON.parse(localStorage.getItem("newtodo"))

    let loginUser = view.find((elem)=>{
        return elem.id === Number(id);
    })

    return <>
        {/* <h1>Hey {loginUser.name}, Welcome to Our Login Page</h1>
        <h2> {loginUser.name} You are {loginUser.age} years old, your email id is {loginUser.email} and you are from {loginUser.city} city.</h2> */}
        
        <h1>My Todo List</h1>
        <Todo userId={id} />

        <button><NavLink to='/' >LogOut</NavLink></button>
    </>
}
export default Welcome;