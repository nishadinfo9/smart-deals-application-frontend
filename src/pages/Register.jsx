import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import Input from "../utils/Input";
import Button from "../utils/Button";
import GoogleBtn from "../utils/GoogleBtn";
import { AuthContext } from "../context/AuthContenxt";

const Register = () => {
  const navigate = useNavigate();
  const { registerUser, updateUserProfile, googleLogin } =
    useContext(AuthContext);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const registerHandler = async (data) => {
    if (!data) return;
    const { name, email, photoURL, password } = data;

    const response = await registerUser(email, password);
    if (!response) return;
    await updateUserProfile(name, photoURL);
    reset();
    navigate("/");
  };

  const googleLoginHandler = async () => {
    await googleLogin();
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white px-4">
      <div className="w-full max-w-sm bg-gray-900 p-6 rounded-2xl border border-gray-800 shadow-lg">
        <h2 className="text-3xl font-bold text-center mb-6">Create Account</h2>

        <form onSubmit={handleSubmit(registerHandler)}>
          <Input
            label={"Name"}
            type={"text"}
            placeholder={"Enter Your Name"}
            {...register("name", {
              required: "name is required",
              pattern: {
                value: /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/,
                message:
                  "Name can only contain letters, spaces, hyphens, or apostrophes",
              },
            })}
            error={errors?.name?.message}
          />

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
            type={"text"}
            label={"photoURL"}
            placeholder="Enter Your photoURL"
            {...register("photoURL", {
              required: "photoURL is required",
            })}
            error={errors?.photoURL?.message}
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
            Register
          </Button>
        </form>
        <div className="space-y-5 pt-3">
          <GoogleBtn googleLoginHandler={googleLoginHandler} />

          <p className="text-center text-sm text-gray-400">
            Already have an account?{" "}
            <Link to={"/login"} className="text-blue-500 hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
