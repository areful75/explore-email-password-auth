import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Layout/Root.jsx';
import Home from './Home/Home.jsx';
import Login from './Login/Login.jsx';
import Registration from './Registration.jsx';
import SignUp from './SignUp/SignUp.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    children:[
      {index:true,Component:Home},
      {path:'/login',Component:Login},
      {path:'/registration',Component:Registration},
      {path:'/signup',Component:SignUp}

    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
