import { lazy } from 'react'
import Layout from './components/layout/Layout'
import Home from './pages/Home'

const Projects = lazy(() => import('./pages/Projects'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const Contact = lazy(() => import('./pages/Contact'))
const Services = lazy(() => import('./pages/Services'))
const ServicePage = lazy(() => import('./pages/ServicePage'))
const Region = lazy(() => import('./pages/Region'))
const NotFound = lazy(() => import('./pages/NotFound'))

// Shared by the browser router (App.jsx) and the build-time pre-renderer (entry-server.jsx).
export const routes = [
  {
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'projects', element: <Projects /> },
      { path: 'projects/:slug', element: <ProjectDetail /> },
      { path: 'services', element: <Services /> },
      { path: 'services/:slug', element: <ServicePage /> },
      { path: 'contact', element: <Contact /> },
      { path: 'locations/:region', element: <Region /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]
