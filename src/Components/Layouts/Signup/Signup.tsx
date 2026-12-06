import {
  LuUser,
  LuAtSign,
  LuMail,
  LuUsers,
  LuCalendar,
  LuLock,
  LuUserPlus,
} from "react-icons/lu";
import * as zod from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios, { isAxiosError } from "axios";
import toast from "react-hot-toast";
import { RotatingLines } from "react-loader-spinner";
import { useState } from "react";
import { useNavigate } from "react-router";

const RegisterSchema = zod
  .object({
    name: zod
      .string()
      .nonempty("Name is Required")
      .min(5, "Minimum letters should be more than 5"),
    username: zod
      .string()
      .nonempty("Username is Required")
      .min(5, "Minimum letters should be more than 5"),
    email: zod
      .email()
      .nonempty("Email is Required")
      .regex(
        /^[A-Za-z0-9_%+'-]+(?:\.[A-Za-z0-9_%+'-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/,
        "Enter Valid Email",
      ),
    dateOfBirth: zod.date().refine(
      (x) => {
        const birthyear = new Date(x).getFullYear();
        const yearnow = new Date().getFullYear();
        if (yearnow - birthyear >= 16) {
          return true;
        } else {
          return false;
        }
      },
      { error: "You should be more than 16 years old" },
    ),
    gender: zod.enum(["male", "female", ""], "Select a Gender"),
    password: zod
      .string()
      .nonempty("Password is Required")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "Min. 8 chars: 1 uppercase, 1 lowercase, 1 number, 1 symbol",
      ),
    rePassword: zod.string().nonempty("Password is Required"),
  })
  .refine((data) => data.password === data.rePassword, {
    error: "Password is not matched",
    path: ["rePassword"],
  });

type RegesterValue = {
  name: string;
  username: string;
  email: string;
  dateOfBirth: Date;
  gender: "male" | "female" | "";
  password: string;
  rePassword: string;
};

export default function Signup() {
  const nav = useNavigate()
  const [loading, setloading] = useState(false);

  const { handleSubmit, register, formState } = useForm<RegesterValue>({
    defaultValues: {
      name: "",
      username: "",
      email: "",
      dateOfBirth: new Date(),
      gender: "",
      password: "",
      rePassword: "",
    },
    resolver: zodResolver(RegisterSchema),
  });
  async function SendRegisteredApi(values: RegesterValue) {
    setloading(true);
    try {
      const { data } = await axios.post(
        "https://route-posts.routemisr.com/users/signup",
        values,
      );

      toast.success(data.message);

      setTimeout(() => {
        nav('/auth/login')
      }, 2000);
      
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(error.response?.data.message);
      }
    } finally {
      setloading(false);
    }
  }

  return (
    <div className="w-full max-w-md mx-auto space-y-5 animate-form">
      <div className="space-y-1 text-center sm:text-left">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
          Create an account
        </h2>
        <p className="text-xs sm:text-sm text-slate-600">
          Join Route Posts and start sharing with friends.
        </p>
      </div>

      <form onSubmit={handleSubmit(SendRegisteredApi)} className="space-y-3">
        <div className="relative">
          <LuUser className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base" />
          <input
            {...register("name")}
            id="name"
            type="text"
            placeholder="Full name"
            className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition"
          />
        </div>
        {formState.errors.name && (
          <p className="bg-red-100 text-red-600 text-sm ">
            {formState.errors.name?.message}
          </p>
        )}
        <div className="relative">
          <LuAtSign className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base" />
          <input
            id="userName"
            {...register("username")}
            type="text"
            placeholder="Username (optional)"
            className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition"
          />
        </div>
        {formState.errors.username && (
          <p className="bg-red-100 text-red-600 text-sm ">
            {formState.errors.username?.message}
          </p>
        )}
        <div className="relative">
          <LuMail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base" />
          <input
            id="email"
            {...register("email")}
            type="text"
            placeholder="Email address"
            className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition"
          />
        </div>
        {formState.errors.email && (
          <p className="bg-red-100 text-red-600 text-sm ">
            {formState.errors.email?.message}
          </p>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="relative">
            <LuUsers className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base" />
            <select
              id="gender"
              {...register("gender")}
              defaultValue=""
              className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm text-slate-900 bg-white focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition"
            >
              <option value="" disabled>
                Gender
              </option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
          {formState.errors.gender && (
            <p className="bg-red-100 text-red-600 text-sm ">
              {formState.errors.gender?.message}
            </p>
          )}
          <div className="relative">
            <LuCalendar className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base" />
            <input
              id="dateOfBirth"
              {...register("dateOfBirth", { valueAsDate: true })}
              type="date"
              aria-label="Birthday"
              className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition"
            />
          </div>
        </div>
        {formState.errors.dateOfBirth && (
          <p className="bg-red-100 text-red-600 text-sm ">
            {formState.errors.dateOfBirth?.message}
          </p>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="relative">
            <LuLock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base" />
            <input
              id="password"
              {...register("password")}
              type="password"
              placeholder="Password"
              className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition"
            />
          </div>
          {formState.errors.password && (
            <p className="bg-red-100 text-red-600 text-sm ">
              {formState.errors.password?.message}
            </p>
          )}
          <div className="relative">
            <LuLock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base" />
            <input
              id="rePassword"
              {...register("rePassword")}
              type="password"
              placeholder="Confirm password"
              className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition"
            />
          </div>
        </div>
        {formState.errors.rePassword && (
          <p className="bg-red-100 text-red-600 text-sm ">
            {formState.errors.rePassword?.message}
          </p>
        )}

        <button
          type="submit"
          disabled ={loading}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white font-semibold py-2.5 text-sm transition cursor-pointer shadow-sm"
        >
          {loading ? (

            <>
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
            <span>Creating Account .... </span>
            </>

          ) : (
            <>
              <LuUserPlus className="text-base" />
              <span>Create Account</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
