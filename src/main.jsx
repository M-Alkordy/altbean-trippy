import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Root from './pages/Root.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Service from './pages/Service.jsx'
import Contact from './pages/Contact.jsx'

const routes = createBrowserRouter([
  {
    path : "/",
    element : <Root />,
    children : [
      {
        path : "" ,
        element : <Home />
      },
      {
        path : "about" ,
        element : <About />
      },
      {
        path : "service" ,
        element : <Service />
      },
      {
        path : "contact" ,
        element : <Contact />
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={routes} />
  </StrictMode>,
)
