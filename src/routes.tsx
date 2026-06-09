import { createBrowserRouter } from 'react-router-dom'; 

import Home from './components/Home';
import Moeda from './components/Moeda'

import Layout from './components/Layout';

const router = createBrowserRouter ([ 
    {
    element: <Layout/>, 
    children: [ 
        {
            path: "/",
            element: <Home/>
        },
        {
            path: "/:id",
            element: <Moeda/>
        }
    ]
    }
])

export { router }