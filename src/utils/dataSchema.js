import { z } from "zod";

export const validateSignUpSchema = z
  .object({
    firstName: z.string().min(2, { message: "Name must be at least 2 characters long." }),
    lastName: z.string().min(2, { message: "Name must be at least 2 characters long." }),
    phone: z.string().min(10, { message: "Phone number must be at least 10 digits long." }),
    email: z.email({ message: "No email address entered." })
    .regex(/[@.]/, {message: "Enter a valid email address."}), 
    password: z.string().min(8, { message: "Password must be at least 8 characters long." })
      .regex(/[A-Z]/, {message: "Password must contain at least one uppercase letter"})
      .regex(/[a-z]/, {message: "Password must contain at least one lowercase letter"})
      .regex(/[!@#$%^&*(),.?":{}|<>]/, {message: "Password must contain at least one special character"}),
    repeatPassword: z.string(),}).refine((data) => data.password === data.repeatPassword, {
    message: "Passwords do not match",
    path: ["repeatPassword"],  
});

export const validateSignInSchema = z.object({
  email: z.email(),
  password: z
    .string()
    .min(8, {
      message: "Password must be at least 8 characters long",
    })
    .regex(/[A-Z]/, {
      message: "Password must contain at least one uppercase letter",
    })
    .regex(/[a-z]/, {
      message: "Password must contain at least one lowercase letter",
    })
    .regex(/[!@#$%^&*(),.?":{}|<>]/, {
      message: "Password must contain at least one special character",
    }),
});

export const validateAccountSchema = z.object({
  verifcationToken: z.string().min(6, {
    message: "Verification code must be at least 6 characters long",
  }),
});

export const forgotPasswordSchema = z.object({
  email: z.email({
    message: "Please enter a valid email",
  }),
});

export const validateResetPasswordSchema = z.object({
  password: z
    .string()
    .min(8, {
      message: "Password must be at least 8 characters long",
    })
    .regex(/[A-Z]/, {
      message: "Password must contain at least one uppercase letter",
    })
    .regex(/[a-z]/, {
      message: "Password must contain at least one lowercase letter",
    })
    .regex(/[0-9]/, { message: "Password must contain at least one number", })
    .regex(/[!@#$%^&*(),.?":{}|<>]/, {
      message: "Password must contain at least one special character",
    }),
  confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const updatePasswordSchema = z.object({
  password: z
    .string()
    .min(8, {
      message: "Password must be at least 8 characters long",
    })
    .regex(/[A-Z]/, {
      message: "Password must contain at least one uppercase letter",
    })
    .regex(/[a-z]/, {
      message: "Password must contain at least one lowercase letter",
    })
    .regex(/[!@#$%^&*(),.?":{}|<>]/, {
      message: "Password must contain at least one special character",
    }),
  newPassword: z
    .string()
    .min(8, {
      message: "New Password must be at least 8 characters long",
    })
    .regex(/[A-Z]/, {
      message: "New Password must contain at least one uppercase letter",
    })
    .regex(/[a-z]/, {
      message: "New Password must contain at least one lowercase letter",
    })
    .regex(/[!@#$%^&*(),.?":{}|<>]/, {
      message: "New Password must contain at least one special character",
    }),
  confirmPassword: z
    .string()
    .min(8, {
      message: "Confirm Password must be at least 8 characters long",
    })
    .regex(/[A-Z]/, {
      message: "Confirm Password must contain at least one uppercase letter",
    })
    .regex(/[a-z]/, {
      message: "Confirm Password must contain at least one lowercase letter",
    })
    .regex(/[!@#$%^&*(),.?":{}|<>]/, {
      message: "Confirm Password must contain at least one special character",
    }),
});

export const validateUserSchema = z.object({
  fullname: z.string().min(3, {
    message: "Full name must be at least 3 characters long",
  }),
  email: z.string().email(),
  phone: z.string().min(10, {
    message: "Phone number must be at least 10 characters long",
  }),
  dateOfBirth: z.string().date(),
});

export const productSchema = z.object({
  title: z.string().min(3, { message: "Title is required" }),
  price: z.number().min(0, { message: "Price is required" }),
  stock: z.number().min(0),
  category: z.string().min(1),
  gender: z.string().optional(),
  material: z.string().optional(),
  thumbnail: z.string().url().optional(),
  images: z.string().optional(), // comma separated; parsed by submit handler
});
