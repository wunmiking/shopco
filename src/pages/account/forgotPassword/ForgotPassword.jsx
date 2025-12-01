import ErrorAlert from "@/components/ErrorAlert";
import useMetaArgs from "@/hooks/useMeta";
import { RiMailLine } from "@remixicon/react";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema } from "@/utils/dataSchema";
import { forgotPasswordApi } from "@/api/authApi";


export default function ForgotPassword() {
  // Meta Tags
  useMetaArgs({
    title: "Forgot Password - ShopCo",
    description:
      "Reset your ShopCo account password securely and regain access to your account.",
    keywords: "Forgot Password, Reset Password, ShopCo, Account Recovery",
  });

  const [serverError, setServerError] = useState(null);

  // React Hook Form setup
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onTouched",
  });

  // React Query mutation
  const mutation = useMutation({
    mutationFn: forgotPasswordApi,
    onMutate: () => {
      // Clear server error before a new attempt
      setServerError(null);
    },
    onSuccess: (response) => {
      // show success message
      toast.success(response?.data?.message || "Password reset link sent to your email!");
      reset(); //this clears the form after successful submission
    },
    onError: (error) => {
      if(import.meta.env.DEV)
       console.log("Forgot password error:",error);

      const message =   error?.response?.data?.message || error?.message ||
          "Failed to send password reset link. Try again."
      
      setServerError(message);
      toast.error(message);
    },
  });

  const onSubmit = async (data) => {
    mutation.mutate({email: data.email});
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-center text-2xl font-semibold mb-2">Forgot Password</h2>
        <p className="text-center text-sm text-gray-600 mb-6">
          Enter your email address and we'll send you a code to reset your password.
        </p>

        {serverError && <ErrorAlert error={serverError} />}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Email */}
          <div className="relative">
            {/* Use center vertical alignment */}
            <RiMailLine className="absolute left-3 top-6 -translate-y-1/2 text-gray-400" />
            <input
            label="Email"
              type="email"
              placeholder="Enter your email"
              {...register("email")}
              aria-invalid={errors.email ? "true" : "false"}
              className="w-full border rounded-lg pl-10 pr-3 py-3 focus:ring-2 focus:ring-black outline-none"
            />
            {errors.email && (
              <p role="alert" className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={mutation.isLoading}
            className="w-full bg-black hover:bg-gray-500 text-white py-3 rounded-lg font-semibold transition"
          >
            {mutation.isLoading ? "Sending..." : "Send Reset Link"}
          </button>

          <div className="text-center mt-4">
            <Link to="/account/signin" className="text-blue-500 font-bold text-sm">
              Back to Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}