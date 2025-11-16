import React, { useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import Input from "../utils/Input";
import Button from "../utils/Button";
import { AuthContext } from "../context/AuthContenxt";

const Login = () => {
  const { loggedInUser } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const loginHandler = async (data) => {
    try {
      if (!data) return;
      const { email, password } = data;
      await loggedInUser(email, password);
      reset();
      navigate(location.state || "/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white px-4">
      <div className="w-full max-w-sm bg-gray-900 p-6 rounded-2xl border border-gray-800 shadow-lg">
        <form onSubmit={handleSubmit(loginHandler)}>
          <Input
            type={"email"}
            label={"Email"}
            placeholder="Enter Your Email"
            {...register("email", {
              required: "email is required",
              pattern: {
                value: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
                message: "Please enter a valid email address",
              },
            })}
            error={errors?.email?.message}
          />

          <Input
            type={"password"}
            label={"Password"}
            placeholder="Enter Your Password"
            {...register("password", {
              required: "password is required",
              pattern: {
                value:
                  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+={}[\]|\\:;"'<>,.?/~`]).{8,}$/,
                message:
                  "Password must include uppercase, lowercase, number, and special character",
              },
            })}
            error={errors?.password?.message}
          />
          <Button className="w-full btn-success" type="submit">
            Login
          </Button>
        </form>

        <p className="text-center text-sm text-gray-400 mt-6">
          Don’t have an account?{" "}
          <Link to={"/register"} className="text-blue-500 hover:underline">
            register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
