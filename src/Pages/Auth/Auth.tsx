import React from "react";
import { Outlet, NavLink } from "react-router";
import {
  LuSparkles,
  LuCalendarCheck,
  LuGraduationCap,
  LuBuilding2,
  LuMapPin,
  LuLayers,
  LuLogIn,
  LuUserPlus,
} from "react-icons/lu";

export default function Auth() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex items-center justify-center px-4 py-6 sm:px-6 lg:px-8">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* القسم الأيسر: التعريف بـ Route Posts و Route Academy */}
        <section className="lg:col-span-7 space-y-5">
          <div className="space-y-2 text-center lg:text-left">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-blue-800">
              Route Posts
            </h1>
            <p className="text-sm sm:text-lg lg:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0">
              Connect with friends and the world around you on Route Posts.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs space-y-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-600">
                <LuSparkles className="text-sm" />
                <span>About Route Academy</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                Egypt&apos;s Leading IT Training Center Since 2012
              </h2>
            </div>

            <p className="text-xs sm:text-sm lg:text-base leading-relaxed text-slate-600">
              Route Academy is the premier IT training center in Egypt,
              established in 2012. We specialize in delivering high-quality
              training courses in programming, web development, and application
              development. We&apos;ve identified the unique challenges people may
              face when learning new technology and made efforts to provide
              strategies to overcome them.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 sm:gap-3 pt-1">
              <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-base sm:text-lg font-bold text-blue-600">
                  <LuCalendarCheck className="text-sm shrink-0" />
                  <span>2012</span>
                </div>
                <div className="text-xs text-slate-600 mt-0.5">Founded</div>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-base sm:text-lg font-bold text-blue-600">
                  <LuGraduationCap className="text-sm shrink-0" />
                  <span>40K+</span>
                </div>
                <div className="text-xs text-slate-600 mt-0.5">Graduates</div>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-base sm:text-lg font-bold text-blue-600">
                  <LuBuilding2 className="text-sm shrink-0" />
                  <span>50+</span>
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  Partner Companies
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-base sm:text-lg font-bold text-blue-600">
                  <LuMapPin className="text-sm shrink-0" />
                  <span>5</span>
                </div>
                <div className="text-xs text-slate-600 mt-0.5">Branches</div>
              </div>

              <div className="col-span-2 sm:col-span-1 rounded-xl bg-slate-50 border border-slate-200/80 p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-base sm:text-lg font-bold text-blue-600">
                  <LuLayers className="text-sm shrink-0" />
                  <span>20</span>
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  Diplomas Available
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* القسم الأيمن: حاوية تسجيل الدخول / إنشاء حساب */}
        <section className="lg:col-span-5 w-full">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs space-y-5">
            <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 text-sm font-semibold">
              <NavLink
                to="/auth/login"
                className={({ isActive }) =>
                  `flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-white text-blue-700 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`
                }
              >
                <LuLogIn className="text-base" />
                <span>Login</span>
              </NavLink>

              <NavLink
                to="/auth/signup"
                className={({ isActive }) =>
                  `flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-white text-blue-700 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`
                }
              >
                <LuUserPlus className="text-base" />
                <span>Register</span>
              </NavLink>
            </div>

            <Outlet />
          </div>
        </section>
      </div>
    </div>
  );
}