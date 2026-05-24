import React from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import { useFormik } from 'formik';
import * as Yup from 'yup'
import { axiosRequest } from '@/utils/token';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { saveToken } from '@/utils/token';
import { useAuth } from '../App';
export default function Login() {
  const { login } = useAuth();
  const navigate=useNavigate()
  const formik = useFormik({
    initialValues: {
      userName: "",
      password: "",
    },
    validationSchema: Yup.object({
      userName: Yup.string().required("Username is required"),
      password: Yup.string().required("Password is required"),
    }),
    onSubmit: async (values) => {
      try {
        const res = await axiosRequest.post("/api/Account/login", {
          userName: values.userName,
          password: values.password,
        })
        saveToken(res.data.data)
        toast.success("Logged in successfully!")
        login(res.data.data)
        navigate("/")
      } catch (error) {
              console.error(error);
              
           
              toast.error("Registration failed", {
                description: "Something went wrong. Please try again.",
              });
            }
    },
  })
  return (

    <div className="h-screen w-full flex bg-white dark:bg-zinc-950 transition-colors duration-200 overflow-hidden">  
    
      <div className="w-full  flex flex-col justify-center items-center px-4 sm:px-12 lg:px-24">
        
     
        <div className="w-full max-w-[371px] flex flex-col">
          
        
          <div className="mb-10">
            <h1 className="text-3xl lg:text-[36px] font-medium tracking-[1px] text-black dark:text-white leading-tight font-sans">
              Log in to Exclusive
            </h1>
            <p className="text-base font-normal text-black dark:text-gray-400 mt-4">
              Enter your details below
            </p>
          </div>

        
          <form onSubmit={formik.handleSubmit} className="flex flex-col gap-6">
            <div className="space-y-6">
              
              
              <div className="relative">
                
                <label className="absolute left-3 -top-2.5 bg-white dark:bg-zinc-950 px-1 text-xs font-normal text-gray-500 dark:text-gray-400 transition-colors">
                 User Name
                </label>
                <Input 
                  type="text" 
                  {...formik.getFieldProps("userName")}

                  className="w-full h-14 rounded-md border border-gray-300 dark:border-neutral-800 bg-transparent px-4 text-base focus-visible:ring-1 focus-visible:ring-gray-400 dark:focus-visible:ring-neutral-700 text-black dark:text-white"
              
                />
                {formik.touched.userName && formik.errors.userName ? (
                  <p className="text-red-500 text-xs">{formik.errors.userName}</p>
                ) : null}
              </div>
              
              <div className="relative">
                
                <label className="absolute left-3 -top-2.5 bg-white dark:bg-zinc-950 px-1 text-xs font-normal text-gray-500 dark:text-gray-400 transition-colors">
                  Password
                </label>
                <Input 
                  type="password" 
                  {...formik.getFieldProps("password")}
                  className="w-full h-14 rounded-md border border-gray-300 dark:border-neutral-800 bg-transparent px-4 text-base focus-visible:ring-1 focus-visible:ring-gray-400 dark:focus-visible:ring-neutral-700 text-black dark:text-white"
                />
                {formik.touched.password && formik.errors.password ? (
                  <p className="text-red-500 text-xs">{formik.errors.password}</p>
                ) : null}
              </div>

            </div>

            <div className="text-center mt-2">
              <a 
                href="/forgot-password" 
                className="text-[#db4444] hover:text-[#c33a3a] text-base font-normal transition-colors"
              >
                Forget Password?
              </a>
            </div>

            
            <div className="mt-4">
              <Button 
                type="submit" 
                className="w-full h-14 bg-[#db4444] hover:bg-[#c33a3a] text-white text-base font-medium rounded-md transition-colors"
              >
                Log In
              </Button>
            </div>

          </form>

        </div>
      </div>
    </div>
  );
}