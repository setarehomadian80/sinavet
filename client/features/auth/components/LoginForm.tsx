"use client";

import { useForm } from "react-hook-form";

type LoginFormData = {
  phoneOrEmail: string;
};

export default function LoginForm() {
  const {
    register,
    handleSubmit,
  } = useForm<LoginFormData>();


  function onSubmit(data: LoginFormData) {
    console.log(data);
  }


  return (
    <div
      dir="rtl"
      className="
      shadow 
      shadow-mauve-400
      w-[450px] 
      border 
      mx-auto
      p-10 
      text-start
      rounded-2xl
      absolute
      top-1/2
      left-1/2
      -translate-x-1/2
      -translate-y-1/2
      "
    >

      <div className="flex flex-col">
        <h1 className="text-2xl text-black font-bold">
          ورود / ثبت نام
        </h1>

        <span className="mt-10">
          سلام!
        </span>

        <span>
          لطفا شماره موبایل یا ایمیل خود را وارد کنید
        </span>
      </div>


      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 mt-10 *:cursor-pointer"
      >

        <input
          className="
          border
          p-3
          rounded-[8px]
          bg-blue-100
          "
          type="text"
          placeholder="شماره موبایل یا ایمیل"
          {...register("phoneOrEmail")}
        />


        <button
          type="submit"
          className="
          bg-blue-400
          text-white
          font-bold
          rounded-[8px]
          mt-10
          p-3
          "
        >
          ورود
        </button>

      </form>

    </div>
  );
}