import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginValues } from "../schemas/loginSchema";
import { useLoginMutation } from "../store/slices/userApiSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { useNavigate } from "react-router";
import { setCredentials } from "../store/slices/auth";
import { toast } from "react-toastify";
import { useEffect } from "react";

const Login = () => {
    const dispatch = useAppDispatch(); // Typed dispatch
    const userInfo = useAppSelector((state) => state.auth.userInfo);

    const navigate = useNavigate();

    const [login, { isLoading }] = useLoginMutation();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<LoginValues>({
        resolver: zodResolver(loginSchema),
        mode: "onTouched",
    });

    const onSubmit = async (data: LoginValues) => {
        try {
            // 2. Unwrap the result to handle the response/error in the try/catch block
            const response = await login(data).unwrap();

            reset()
            dispatch(setCredentials(response.user));
            toast.success(response.message)
            navigate("/");

        } catch (err: any) {
            toast.error(err?.data?.message)
        }
    };

    useEffect(() => {
        if (userInfo) {
            navigate('/')
        }
    }, [userInfo])

    return (
        <div className="flex justify-center items-center min-h-[80vh] bg-gray-50 p-4">
            <div className="w-full max-w-md p-8 bg-white shadow-lg rounded-xl border border-gray-100">
                <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Welcome Back</h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    {/* Email Field */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
                        <input
                            {...register("email")}
                            type="email"
                            placeholder="name@example.com"
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none transition-all ${errors.email ? "border-red-500 focus:ring-red-200" : "border-gray-300 focus:ring-blue-500"
                                }`}
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                    </div>

                    {/* Password Field */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
                        <input
                            {...register("password")}
                            type="password"
                            placeholder="••••••••"
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none transition-all ${errors.password ? "border-red-500 focus:ring-red-200" : "border-gray-300 focus:ring-blue-500"
                                }`}
                        />
                        {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
                    </div>

                    <button
                        type="submit"
                        // 4. Use 'isLoading' from the mutation instead of form 'isSubmitting'
                        disabled={isLoading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors shadow-md mt-4 disabled:bg-blue-300"
                    >
                        {isLoading ? "Logging in..." : "Sign In"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;