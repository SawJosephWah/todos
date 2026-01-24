import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { profileUpdateSchema, type ProfileUpdateValues } from "../schemas/updateProfileSchema";
import { useUpdateProfileMutation } from "../store/slices/userApiSlice";
import { toast } from "react-toastify";
import { setCredentials } from "../store/slices/auth";

const Profile = () => {
    const dispatch = useAppDispatch();

    const { userInfo } = useAppSelector((state) => state.auth);

    const [updateProfileApi, { isLoading }] = useUpdateProfileMutation();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<ProfileUpdateValues>({
        resolver: zodResolver(profileUpdateSchema),
        mode: "onTouched",

        defaultValues: {
            name: userInfo?.name || "",
            email: userInfo?.email || "",
            password: "",
        },
    });

    const onSubmit = async (data: ProfileUpdateValues) => {
        try {

            const response = await updateProfileApi(data).unwrap();

            dispatch(setCredentials(response.user));

            reset({
                name: response.user.name,
                email: response.user.email,
                password: "",
            });

            toast.success("Profile updated successfully!");
        } catch (error: any) {
            // Safely access error message
            toast.error(error?.data?.message || "An error occurred during update");
        }
    };

    return (
        <div className="flex justify-center items-center min-h-[80vh] bg-gray-50 p-4">
            <div className="w-full max-w-md p-8 bg-white shadow-lg rounded-xl border border-gray-100">
                <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">User Profile</h2>
                <p className="text-gray-500 text-center mb-6 text-sm">Update your account details</p>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    {/* Name Field */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
                        <input
                            {...register("name")}
                            placeholder="Your Name"
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none transition-all ${errors.name ? "border-red-500 focus:ring-red-200" : "border-gray-300 focus:ring-blue-500"
                                }`}
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                    </div>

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
                        <label className="block text-sm font-semibold text-gray-700 mb-1">New Password (leave blank to keep current)</label>
                        <input
                            {...register("password")}
                            type="password"
                            placeholder="••••••••"
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none transition-all ${errors.password ? "border-red-500 focus:ring-red-200" : "border-gray-300 focus:ring-blue-500"
                                }`}
                        />
                        {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
                    </div>

                    {/* Update Button */}
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors shadow-md mt-4 disabled:bg-blue-300 disabled:cursor-not-allowed"
                    >
                        {isSubmitting ? "Updating..." : "Update Profile"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Profile;