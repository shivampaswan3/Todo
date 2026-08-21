import { NavLink } from "react-router-dom";

let SignUp = ()=>{

    return <>
        <h1>Welcome User!</h1>
        <button> <NavLink to='/signup' >Sign Up</NavLink> </button>
        <button> <NavLink to='/login' >Login</NavLink></button>
    </>
}
export default SignUp;