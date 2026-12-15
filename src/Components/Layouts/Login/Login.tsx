import { zodResolver } from "@hookform/resolvers/zod";
import axios, { isAxiosError } from "axios";
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { LuUser, LuLock, LuLogIn } from "react-icons/lu";
import { RotatingLines } from "react-loader-spinner";
import { useNavigate } from "react-router";
import * as zod from "zod";
import { AuthContext } from "../../../Contexts/AuthContext";

type RigestededValues ={
  email: string,
  password: string,
}


const loginSchema = zod.object({
  email: zod
    .email("Please enter vlaid Email!")
    .nonempty("Please enter your Email")
    .regex(
      /^[A-Za-z0-9_%+'-]+(?:\.[A-Za-z0-9_%+'-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/,
      "Enter Valid Email",
    ),
  password: zod
    .string()
    .nonempty("You need to enter a password")
    .regex(
      /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
      "Enter Valid Password",
    ),
});

export default function Login() {

  const {SetTokenData}=useContext(AuthContext)
  const [loading,setloading]=useState(false)
  const nav = useNavigate();
  const { handleSubmit, register, formState } = useForm <RigestededValues>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });

  async function sendLoginApi(values:RigestededValues) {
    setloading(true)
    try {
      const { data } = await axios.post(
        "https://route-posts.routemisr.com/users/signin",
        values,
      );
      toast.success(data.message);
      console.log(data);
      setTimeout(() => {
        SetTokenData(data.data.token)
        nav("/home/feeds");
        
      }, 2000);
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(error.response?.data.message);
        console.log(error.response?.data);
      }
    } finally {
      setloading(false)
    }
  }

  return (
    <div className="w-full max-w-md mx-auto space-y-5">
      <div className="space-y-1 text-center sm:text-left">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
          Log in to Route Posts
        </h2>
        <p className="text-xs sm:text-sm text-slate-600">
          Log in and continue your social journey.
        </p>
      </div>

      <form onSubmit={handleSubmit(sendLoginApi)} className="space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-slate-700"
          >
            Email or username
          </label>
          <div className="relative">
            <LuUser className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base" />
            <input
              {...register("email", {
                required: { value: true, message: "Please enter Email !" },
              })}
              id="email"
              name="email"
              type="text"
              placeholder="Enter your email or username"
              className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition"
            />
          </div>
          {formState.errors.email && (
            <p className="bg-red-100 text-red-600 text-sm ">
              {formState.errors.email?.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="password"
            className="block text-sm font-medium text-slate-700"
          >
            Password
          </label>
          <div className="relative">
            <LuLock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base" />
            <input
              {...register("password")}
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition"
            />
          </div>
          {formState.errors.password && (
            <p className="bg-red-100 text-red-600 text-sm ">
              {formState.errors.password?.message}
            </p>
          )}
        </div>

        <button
        disabled={loading}
          type="submit"
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white font-semibold py-2.5 text-sm transition cursor-pointer shadow-sm"
        >
          {loading?
          (<>
              <RotatingLines
              visible={true}
              height="22"
              width="22"
              color="grey"
              strokeWidth="5"
              animationDuration="0.75"
              ariaLabel="rotating-lines-loading"
              wrapperStyle={{}}
              wrapperClass=""
            />
            <span>Signing in .... </span>
            
          </>):(<>
          <LuLogIn className="text-base" />
          <span>Log In</span>
          </>)}

        </button>

        <div className="pt-1 text-center">
          <span className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline transition cursor-pointer">
            Forgot password?
          </span>
        </div>
      </form>
    </div>
  );
}
