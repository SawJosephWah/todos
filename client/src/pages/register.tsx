import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type RegisterValues } from "../schemas/registerSchema";
import { useAppDispatch } from "../store/hooks";
import { useNavigate } from "react-router";
import { useRegisterMutation } from "../store/slices/userApiSlice";
import { setCredentials } from "../store/slices/auth";
import { toast } from "react-toastify";

const Register = () => {
  const dispatch = useAppDispatch(); // Typed dispatch

  const navigate = useNavigate();

  const [registerApi, { isLoading }] = useRegisterMutation();


  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched", // Validates when the user clicks out of a field
  });

  // 2. Handle form submission
  const onSubmit = async (data: RegisterValues) => {

    try {
      const response = await registerApi(data).unwrap();
      console.log(response);

      reset()
      dispatch(setCredentials(response.user));
      toast.success(response.message)
      navigate("/");
    } catch (error: any) {
      console.log(error);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh] bg-gray-50 p-4">
      <div className="w-full max-w-md p-8 bg-white shadow-lg rounded-xl border border-gray-100">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Create Account</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Name Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
            <input
              {...register("name")}
              placeholder="John Doe"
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

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors shadow-md mt-4 disabled:bg-blue-300 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Creating Account..." : "Sign Up"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;