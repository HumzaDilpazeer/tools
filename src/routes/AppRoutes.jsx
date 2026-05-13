import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import About from '../pages/About';
import Category from '../pages/Category';
import Contact from '../pages/Contact';
import Dashboard from '../pages/Dashboard';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import ToolDetail from '../pages/ToolDetail';
import Tools from '../pages/Tools';

const router = createBrowserRouter([{ path: '/', element: <MainLayout />, children: [ { index: true, element: <Home /> }, { path: 'tools', element: <Tools /> }, { path: 'tools/:slug', element: <ToolDetail /> }, { path: 'category/:categorySlug', element: <Category /> }, { path: 'about', element: <About /> }, { path: 'contact', element: <Contact /> }, { path: 'login', element: <Login /> }, { path: 'register', element: <Register /> }, { path: 'dashboard', element: <Dashboard /> } ] }]);
export default function AppRoutes() { return <RouterProvider router={router} />; }
