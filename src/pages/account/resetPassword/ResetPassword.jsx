// src/pages/account/ResetPassword.jsx

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { validateResetPasswordSchema } from "@/utils/dataSchema";
import { calculatePasswordStrength } from "@/utils/passwordUtils";
import { RiLockPasswordLine } from "@remixicon/react";
import ErrorAlert from "@/components/ErrorAlert";
import { toast } from "sonner";

export default function ResetPassword() {
  const [passwordStrength, setPasswordStrength] = useState(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(validateResetPasswordSchema),
  });

  const password = watch("password");

  const onSubmit = async (data) => {
    console.log("Reset data:", data);
    toast.success("Password reset successful!");
  };

  // Update strength dynamically
  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPasswordStrength(calculatePasswordStrength(value));
  };

  return (
    <div className="min-h-auto flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6">

        
        <h2 className="text-center text-2xl font-bold mb-6">Reset Password</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Password */}
          <div className="relative">
            <RiLockPasswordLine className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="password"
              placeholder="New Password"
              {...register("password")}
              onChange={handlePasswordChange}
              className="w-full border rounded-lg pl-10 pr-3 py-3 focus:ring-2 focus:ring-black outline-none"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>

          {/* Password Strength Meter */}
          {password && passwordStrength && (
            <div className="mt-2">
              <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${passwordStrength.color} ${passwordStrength.width}`}
                ></div>
              </div>
              <p className="text-sm text-gray-600">
                Strength: <span className="font-semibold">{passwordStrength.label}</span>
              </p>
            </div>
          )}

          {/* Confirm Password */}
          <div className="relative">
            <RiLockPasswordLine className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="password"
              placeholder="Confirm Password"
              {...register("confirmPassword")}
              className="w-full border rounded-lg pl-10 pr-3 py-3 focus:ring-2 focus:ring-black outline-none"
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-700 transition"
          >
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
}
