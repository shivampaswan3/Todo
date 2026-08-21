import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Registration from "./Registration";
import SignUp from "./SignUp";
import Login from "./Login";
import Welcome from "./Welcome";

let App = ()=>{

  let router = createBrowserRouter([
    {
      path: '/',
      element: <SignUp/>
    },
    {
      path: 'signup',
      element: <Registration/>
    },
    {
      path: 'login',
      element: <Login/>
    },
    {
      path: 'welcome/:id',
      element: <Welcome/>
    },
    {
      path: 'welcome',
      element:<Welcome/>
    }
  ]);
  return <>
    <RouterProvider router={router} />
  </>
}
export default App;