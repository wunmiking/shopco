
import ErrorAlert from "@/components/ErrorAlert";
import useMetaArgs from "@/hooks/useMeta"
import { RiMailLine, RiLockPasswordLine, RiUserLine, RiPhoneLine } from "@remixicon/react";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";
import { validateSignUpSchema } from "@/utils/dataSchema";
import { registerUser } from "@/api/auth";
import { useAuth } from "@/store";



export default function SignUp() {

    useMetaArgs({
        title: "Sign Up - ShopCo",
        description: "Create an account on ShopCo to enjoy seamless shopping experience.",
        keywords: "Sign Up, Register, Create Account, ShopCo, Online Shopping, Fashion",
    });

      const [isVisible, setIsVisible] = useState(false);
  const [error, setError] = useState(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(validateSignUpSchema),
  });
  const { setAccessToken, user } = useAuth();
  const navigate = useNavigate();
  const mutation = useMutation({
    mutationFn: registerUser,
    onSuccess: (response) => {
      //what you want to do if api call is a success
      toast.success(response?.data?.message || "Registration successful");
      //save accessToken
      setAccessToken(response?.data?.data?.accessToken);
      if (user && !user?.isVerified) {
        navigate("/verify-account");
      }
    },
    onError: (error) => {
      console.error(error);
      setError(error?.response?.data?.message || "Registration failed");
    },
  });

  const onSubmit = async (data) => {
    mutation.mutate(data); //submiting our form to our mutation function to help us make the api call using our registerUser api
  };

  return (
    <div className="min-h-auto flex items-center justify-center px-4">
      <div className="w-full max-w-2xl bg-white p-6 rounded-2xl shadow-md">
        <h2 className="text-center text-xl font-semibold mb-6">
          Create an Account
        </h2>

        {error && <ErrorAlert error={error} />}

<form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
    <div className="flex flex-col md:flex-row gap-3 md:gap-6">
          {/* First Name */}
          <div className="relative">
            <RiUserLine className="absolute left-3 top-6 -translate-y-1/2 text-gray-400" />
            
            <input
              type="text"
              placeholder="First Name"
              {...register("firstName")}
              className="w-full border rounded-lg pl-10 pr-3 py-3 focus:ring-2 focus:ring-black outline-none"
            />
            {errors.firstName && (
              <p className="text-red-500 text-sm mt-1">{errors.firstName.message}</p>
            )}
          </div>

            {/* Last Name */}
          <div className="relative">
            <RiUserLine className="absolute left-3 top-6 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Last Name"
              {...register("lastName")}
              className="w-full border rounded-lg pl-10 pr-3 py-3 focus:ring-2 focus:ring-black outline-none"
            />
            {errors.lastName && (
              <p className="text-red-500 text-sm mt-1">{errors.lastName.message}</p>
            )}
          </div>
</div>
<div className="flex flex-col md:flex-row gap-3 md:gap-6">
          {/* Phone Number */}
          <div className="relative">
            <RiPhoneLine className="absolute left-3 top-6 -translate-y-1/2 text-gray-400" />
            <input
              label="Phone Number"
              type="tel"
              placeholder="Phone Number"
              {...register("phone")}
              className="w-50% border rounded-lg pl-10 pr-3 py-3 focus:ring-2 focus:ring-black outline-none"
            />
            {errors.phone && (
              <p className="text-red-500 text-sm pt-1">{errors.phone.message}</p>
            )}
          </div>
          
          {/* Email */}
          <div className="relative">
            <RiMailLine className="absolute left-3 top-6 -translate-y-1/2 text-gray-400" />
            <input
            label="Email"
              type="email"
              placeholder="Email"
              {...register("email")}
              className="w-full border rounded-lg pl-10 pr-3 py-3 focus:ring-2 focus:ring-black outline-none"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>
</div>
<div className="flex flex-col md:flex-row gap-3 md:gap-6">
          {/* Password */}
          <div className="relative">
            <RiLockPasswordLine className="absolute left-3 top-6 -translate-y-1/2 text-gray-400" />
            <input 
            label="Password"
              type="password" 
              placeholder="Password"
              {...register("password")}
              errors={errors}
              name="password"
              isVisible={isVisible}
              setIsVisible={setIsVisible}
              className="w-full border rounded-lg pl-10 pr-3 py-3 focus:ring-2 focus:ring-black outline-none"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>

          {/* Repeat Password */}
          <div className="relative">
            <RiLockPasswordLine className="absolute left-3 top-6 -translate-y-1/2 text-gray-400" />
            <input
            label="Repeat Password"
              type="password"
              placeholder="Repeat Password"
              {...register("repeatPassword")}
              errors={errors}
              name="repeatPassword"
              isVisible={isVisible}
              setIsVisible={setIsVisible}
              className="w-full border rounded-lg pl-10 pr-3 py-3 focus:ring-2 focus:ring-black outline-none"
            />
            {errors.repeatPassword && (
              <p className="text-red-500 text-sm mt-1">{errors.repeatPassword.message}</p>
            )}
          </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={mutation.isPending}
            className="w-full bg-black hover:bg-gray-500 text-white py-3 rounded-lg font-semibold transition"
          >
            {mutation.isPending ? "Signing Up..." : "Sign up"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-4">
          <div className="flex-1 border-t border-gray-300"></div>
          <span className="px-3 text-gray-500 text-sm">Or</span>
          <div className="flex-1 border-t border-gray-300"></div>
        </div>

        {/* Google Sign In */}
        <button className="w-full border border-gray-300 py-3 rounded-lg flex items-center justify-center gap-2  bg-black hover:bg-gray-500 text-white">
          <img src="/google-icon.png" alt="Google" className="w-5 h-5" />
          Continue with Google
        </button>

        {/* Bottom Text */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{" "}
          <Link to="/account/signin" className="font-semibold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
