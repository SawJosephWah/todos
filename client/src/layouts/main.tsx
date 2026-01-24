import { Outlet } from 'react-router';
import Header from '../components/Header';
import { Bounce, ToastContainer } from 'react-toastify';

const MainLayout = () => {
    return (
        <div className="app-container">
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Bounce}
            />
            <Header />
            <Outlet />
        </div>
    );
};

export default MainLayout; 