import { createRoot } from 'react-dom/client';
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router"; // Ensure consistent import
import MainLayout from './layouts/main';
import NoteList from './components/NoteList';
import Register from './pages/register';
import CounterPage from './pages/counter';
import LoginPage from './pages/login';
import ProfilePage from './pages/profile';
import { Provider } from 'react-redux';
import { store } from './store';
import Protect from './Protect/Protect';

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <NoteList />,
            },
            {
                path: "register",
                element: <Register />,
            },
            {
                path: "counter",
                element: <CounterPage />,
            },
            {
                path: "login",
                element: <LoginPage></LoginPage>,
            },
            {
                path: "profile",
                element: <Protect>
                    <ProfilePage></ProfilePage>
                </Protect>
            },
        ],
    },
]);

createRoot(document.getElementById('root')!).render(
    <Provider store={store}>
        <RouterProvider router={router} />
    </Provider>
);