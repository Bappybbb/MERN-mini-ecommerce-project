import React, { useState } from "react";

import { Button } from "@/components/ui/button";

import {
  Card,
   CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
  
const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading , setLoading] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
    const navigate = useNavigate()
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


        const  submitHandler = async (e)=>{
          e.preventDefault()
          console.log(formData)
          
          try {

              setLoading(true)

            const res = await axios.post(  `http://localhost:8000/api/v1/user/register`,formData ,{
                headers:{
                "Content-Type":"application/json"
              }}
            )
           if (res.data.success) {
             toast.success(res.data.message);

             setTimeout(() => {
               navigate("/verify");
             }, 500);
           }
          } catch (error) {
              console.log(error)
                 toast.error( error?.response?.data?.message || "Something went wrong")
          }finally{
              setLoading(false)
          }

        }

 

  return (
    <div className="flex justify-center items-center min-h-screen bg-pink-100">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Create your account</CardTitle>
          <CardDescription>
            Enter your email and password to create your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={submitHandler}>
            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-4">
                <div className=" grid gap-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    name="firstName"
                    type="text"
                    placeholder="John"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className=" grid gap-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    name="lastName"
                    type="text"
                    placeholder="Doe"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className=" grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="m@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  placeholder="Create a password"
                  type="text"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="pr-10"
                  style={{
                    WebkitTextSecurity: showPassword ? "none" : "disc",
                  }}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5 text-gray-700" />
                  ) : (
                    <Eye className="w-5 h-5 text-gray-700" />
                  )}
                </button>
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button
            onClick={submitHandler}
            type="submit"
            className="w-full cursor-pointer  bg-pink-600 hover:bg-pink-800 "
          >
            {loading ? <>  <Loader2  className='h-4 w-4 animate-spin mr-2'  />Please wait  </> : "SignUp"}
          </Button>

          <p className="text-gray-700 text-sm">
            Already have an account?{" "}
            <Link
              to="/login"
              className="hover:underline cursor-pointer font-bold text-pink-800"
            >
              Login
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default SignUp;
