import React from 'react';

import { createBrowserRouter } from "react-router";
import RootLayout from './RootLayout';
import Home from '../Pages/Home'
import App from '../Pages/Installation';
import Installation from '../Pages/Installation'

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout></RootLayout>,


    children:[
    {index:true,
      element:<Home></Home>
    },
    {
      path:'/app',
      element:<App></App>
    },
    {
      path:'/installation',
      element:<Installation></Installation>
    },



    ]
  },
]);
