import React from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useFormik } from "formik";
import * as Yup from "yup";
import { axiosRequest } from '../utils/token';
import { useNavigate } from 'react-router-dom';
import { toast } from "sonner"; // Импортируем напрямую из sonner

export default function SignUp() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      userName: "",
      email: "",
      password: "",
      confirmPassword: "",
      phoneNumber: "",
    },
    validationSchema: Yup.object({
      userName: Yup.string().required("Name is required"),
      phoneNumber: Yup.string().required("Phone number is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      password: Yup.string().required("Password is required").min(6, "Password must be at least 6 characters"),
      confirmPassword: Yup.string().oneOf([Yup.ref("password")], "Passwords must match")
    }),
    onSubmit: async (values) => {
      try {
        await axiosRequest.post("/api/Account/register", {
          userName: values.userName,
          email: values.email,
          password: values.password,
          confirmPassword: values.confirmPassword,
          phoneNumber: values.phoneNumber,
        });

        // Успешный тост через sonner
        toast.success("Success!", {
          description: "Your account has been created successfully.",
        });

        formik.resetForm();
        navigate('/login');
      } catch (error) {
        console.error(error);
        
     
        toast.error("Registration failed", {
          description: "Something went wrong. Please try again.",
        });
      }
    }
  });

  return (
    <div className="h-screen w-full flex bg-white dark:bg-zinc-950 transition-colors duration-200 overflow-hidden">
      <div className="w-full flex flex-col justify-center items-center px-4 sm:px-12 lg:px-24">
        <div className="w-full max-w-[371px] flex flex-col">
          
          <div className="mb-8 lg:mb-10">
            <h1 className="text-3xl lg:text-[36px] font-medium tracking-[1px] text-black dark:text-white leading-tight font-sans">
              Create an account
            </h1>
            <p className="text-base font-normal text-black dark:text-gray-400 mt-4">
              Enter your details below
            </p>
          </div>

          <form onSubmit={formik.handleSubmit} className="flex flex-col gap-5 lg:gap-6">
            <div className="space-y-4 lg:space-y-5">
              <div>
                <Input 
                  type="text" 
                  placeholder="Name" 
                  {...formik.getFieldProps("userName")}
                  className="w-full h-11 lg:h-12 rounded-md border border-gray-300 dark:border-neutral-800 bg-transparent px-4 text-base placeholder:text-gray-400 dark:placeholder:text-gray-500 focus-visible:ring-1 focus-visible:ring-gray-400 dark:focus-visible:ring-neutral-700 text-black dark:text-white"
                />
                {formik.touched.userName && formik.errors.userName && (
                  <p className="text-sm text-red-500 dark:text-red-400 mt-1">{formik.errors.userName}</p>
                )}
              </div>
              
              <div>
                <Input 
                  type="text" 
                  placeholder="Email"
                  {...formik.getFieldProps("email")}
                  className="w-full h-11 lg:h-12 rounded-md border border-gray-300 dark:border-neutral-800 bg-transparent px-4 text-base placeholder:text-gray-400 dark:placeholder:text-gray-500 focus-visible:ring-1 focus-visible:ring-gray-400 dark:focus-visible:ring-neutral-700 text-black dark:text-white"
                />
                {formik.touched.email && formik.errors.email && (
                  <p className="text-sm text-red-500 dark:text-red-400 mt-1">{formik.errors.email}</p>
                )}
              </div>

              <div>
                <Input 
                  type="text" 
                  placeholder="Phone number" 
                  {...formik.getFieldProps("phoneNumber")}
                  className="w-full h-11 lg:h-12 rounded-md border border-gray-300 dark:border-neutral-800 bg-transparent px-4 text-base placeholder:text-gray-400 dark:placeholder:text-gray-500 focus-visible:ring-1 focus-visible:ring-gray-400 dark:focus-visible:ring-neutral-700 text-black dark:text-white"
                />
                {formik.touched.phoneNumber && formik.errors.phoneNumber && (
                  <p className="text-sm text-red-500 dark:text-red-400 mt-1">{formik.errors.phoneNumber}</p>
                )}
              </div>
              
              <div>
                <Input 
                  type="password" 
                  placeholder="Password" 
                  {...formik.getFieldProps("password")}
                  className="w-full h-11 lg:h-12 rounded-md border border-gray-300 dark:border-neutral-800 bg-transparent px-4 text-base placeholder:text-gray-400 dark:placeholder:text-gray-500 focus-visible:ring-1 focus-visible:ring-gray-400 dark:focus-visible:ring-neutral-700 text-black dark:text-white"
                />
                {formik.touched.password && formik.errors.password && (
                  <p className="text-sm text-red-500 dark:text-red-400 mt-1">{formik.errors.password}</p>
                )}
              </div>

              <div>
                <Input 
                  type="password" 
                  placeholder="Confirm Password" 
                  {...formik.getFieldProps("confirmPassword")}
                  className="w-full h-11 lg:h-12 rounded-md border border-gray-300 dark:border-neutral-800 bg-transparent px-4 text-base placeholder:text-gray-400 dark:placeholder:text-gray-500 focus-visible:ring-1 focus-visible:ring-gray-400 dark:focus-visible:ring-neutral-700 text-black dark:text-white"
                />
                {formik.touched.confirmPassword && formik.errors.confirmPassword && (
                  <p className="text-sm text-red-500 dark:text-red-400 mt-1">{formik.errors.confirmPassword}</p>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:gap-4 mt-2">
              <Button 
                type="submit" 
                className="w-full h-12 lg:h-14 bg-[#db4444] hover:bg-[#c33a3a] text-white text-base font-medium rounded-md transition-colors"
                disabled={formik.isSubmitting}
              >
                {formik.isSubmitting ? "Creating..." : "Create Account"}
              </Button>

              <Button 
                type="button" 
                variant="outline"
                className="w-full h-12 lg:h-14 bg-transparent border border-gray-300 dark:border-neutral-800 text-black dark:text-white hover:bg-gray-50 dark:hover:bg-neutral-900 text-base font-normal rounded-md flex items-center justify-center gap-4 transition-colors"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                </svg>
                Sign up with Google
              </Button>
            </div>
          </form>

          <div className="mt-6 lg:mt-8 flex items-center justify-center gap-3 text-sm lg:text-base font-normal">
            <span className="text-gray-500 dark:text-gray-400">
              Already have account?
            </span>
            <a 
              href="/login" 
              className="text-black dark:text-white font-medium underline underline-offset-4 hover:opacity-80 transition-opacity"
            >
              Log in
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}