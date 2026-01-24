import { Link, useNavigate } from 'react-router'; // Added useNavigate
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { useLogoutMutation } from '../store/slices/userApiSlice';
import { logout as logoutAction } from '../store/slices/auth'; // Use the correct name from your slice

const Header = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { userInfo } = useAppSelector((state) => state.auth);

    const [logoutApiCall] = useLogoutMutation();

    const handleLogout = async () => {
        try {
            // 1. Call the server-side logout (clears cookies/session)
            await logoutApiCall({}).unwrap();

            // 2. Clear local state (Redux + LocalStorage)
            dispatch(logoutAction());

            // 3. Redirect to login or home
            navigate('/login');
        } catch (err) {
            console.error("Logout failed:", err);
            // Even if server call fails, usually best to clear local state
            dispatch(logoutAction());
        }
    };

    return (
        <header className="px-6 py-4 border-b border-gray-200 bg-white">
            <nav className="flex items-center justify-between max-w-7xl mx-auto">
                <Link to="/" className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition-colors">
                    SimpleShare
                </Link>

                <div className="flex items-center gap-4">
                    {userInfo ? (
                        <div className="flex items-center gap-4">
                            <Link to="/profile" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">
                                Profile
                            </Link>
                            <span className="text-sm font-medium text-gray-600">
                                Hi, {userInfo.name}
                            </span>
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="px-4 py-2 text-sm font-medium text-white bg-red-500 rounded-md hover:bg-red-600 transition-shadow shadow-sm disabled:bg-red-300"
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <>
                            <Link to="/login" className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">
                                Login
                            </Link>
                            <Link to="/register" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-shadow shadow-sm">
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </nav>
        </header>
    );
};

export default Header;