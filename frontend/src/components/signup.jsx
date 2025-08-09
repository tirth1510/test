import React from "react";
import { ArrowRightCircleIcon } from "@heroicons/react/24/outline";
import bgImage from "../../public/bg-image.png";

const signup = () => {
  return (
    <div
      className="
        min-h-screen 
        flex 
        items-start justify-start
        md:items-center md:justify-center 
        bg-cover bg-center p-4
      "
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="bg-[rgb(8,75,62)] h-auto md:h-[600px] xl:h-[650px] w-full max-w-[950px] rounded-[30px] md:rounded-[40px] xl:rounded-[50px] shadow-lg flex flex-col md:flex-row overflow-hidden">
        {/* Left Section */}
        <div className="flex flex-col justify-between bg-teal-800 w-full md:w-[400px] xl:w-[600px] p-6">
          <img
            src="/image.png"
            alt="better market"
            className="w-30 md:w-40 pl-4 pt-2 h-auto object-contain mb-6"
          />
          <p className="text-[rgb(249,226,186)] text-lg md:text-2xl xl:text-3xl font-gilroy font-bold pb-4 px-4 pr-2 max-w-xs">
            Say hello to global food and beverage producers and suppliers, all
            in one place
          </p>
        </div>

        <div className="bg-white w-full flex flex-col justify-between p-5 md:p-6 xl:pt-5">
          <form className="w-full justmax-w-sm mx-auto flex-1 flex flex-col md:pl-5 md:pr-40 px-5 pt-5">
            <h2 className="text-xl md:text-2xl font-bold font-gilroy">
              Let’s get started
            </h2>
            <p className="text-xl md:text-2xl font-bold font-gilroy mb-8">
              with a few simple steps
            </p>

            <label className="block text-sm font-semibold mb-1">Email</label>
            <input
              type="email"
              className="w-full h-5 border-b-2 border-black focus:border-emerald-500 hover:border-emerald-400 outline-none py-2 mb-6 transition-all duration-300"
            />

            <label className="block text-sm font-semibold mb-1">
              Full Name
            </label>
            <input
              type="text"
              className="w-full h-5 border-b-2 border-black focus:border-emerald-500 hover:border-emerald-400 outline-none py-2 mb-6 transition-all duration-300"
            />

            <label className="block text-sm font-semibold mb-1">Password</label>
            <input
              type="password"
              className="w-full border-b-2 h-5 border-black focus:border-emerald-500 hover:border-emerald-400 outline-none py-2 mb-8 transition-all duration-300"
            />

            <button
              type="submit"
              className="w-full mt-5 bg-emerald-500 text-white font-semibold py-3 rounded-xl hover:bg-emerald-600 transition"
            >
              Sign up
            </button>

            <div className="mt-6 md:pt-30 pt-5 text-center md:text-left space-y-2">
              <p className="text-[13px] md:text-sm text-gray-400">
                By signing up, you agree to our{" "}
                <a href="#" className="underline text-gray-400">
                  Terms of Service
                </a>
                .
              </p>
              <p className="flex items-center justify-center md:justify-start text-[13px] md:text-sm text-gray-400">
                Already have an account?{" "}
                <a
                  href="#"
                  className="text-emerald-500 flex items-center gap-1 ml-1"
                >
                  Log in
                  <ArrowRightCircleIcon className="w-4 h-4" />
                </a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default signup;
