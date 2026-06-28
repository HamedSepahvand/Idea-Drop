import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { registerUser } from "#/api/auth";
import { useAuth } from "#/context/AuthContext";
import validator from "validator";

export const Route = createFileRoute("/(auth)/register/")({
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();
  const { setAccessToken, setUser } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { mutateAsync, isPending } = useMutation({
    mutationFn: registerUser,
    onSuccess: (data) => {
      setAccessToken(data.accessToken);
      setUser(data.user);
      navigate({ to: "/ideas" });
    },
    onError: (err: any) => {
      setError(err.message);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validator.isEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    if (
      !validator.isStrongPassword(password, {
        minLength: 8,
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1,
        minSymbols: 1,
      })
    ) {
      setError(
        "Password must contain at least 8 characters, including uppercase, lowercase, number and symbol",
      );
      return;
    }

    setError("");

    try {
      await mutateAsync({ name, email, password });
    } catch (err: any) {
      console.log(err.message);
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-white/90 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-xl p-5">
      <h1 className="text-3xl font-bold text-center mb-2 text-gray-800">
        Create Account
      </h1>

      <p className="text-gray-500 text-center mb-8">
        Join us and start sharing your ideas
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          type="text"
          className="w-full border border-gray-300 rounded-xl p-3
        outline-none transition-all duration-200
        focus:ring-4 focus:ring-blue-100
        focus:border-blue-500
        placeholder:text-gray-400"
          placeholder="Name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
          }}
          autoComplete="off"
        />

        <input
          type="email"
          className="w-full border border-gray-300 rounded-xl p-3
        outline-none transition-all duration-200
        focus:ring-4 focus:ring-blue-100
        focus:border-blue-500
        placeholder:text-gray-400"
          placeholder="Email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          autoComplete="off"
        />

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            className="w-full border border-gray-300 rounded-xl p-3 pr-12
    outline-none transition-all duration-200
    focus:ring-4 focus:ring-blue-100
    focus:border-blue-500
    placeholder:text-gray-400"
            placeholder="Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            autoComplete="off"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 cursor-pointer"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4">
            {error}
          </div>
        )}

        <button
          className="w-full py-3 rounded-xl
        bg-gradient-to-r from-blue-600 to-indigo-600
        hover:from-blue-700 hover:to-indigo-700
        text-white font-semibold
        shadow-lg shadow-blue-500/20
        transition-all duration-200
        hover:scale-[1.02]
        active:scale-[0.98]
        disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed disabled:hover:scale-none disabled:hover:from-blue-600 disabled:hover:to-indigo-600"
          disabled={
            !name.trim() || !email.trim() || password.length < 8 || isPending
          }
        >
          {isPending ? "Signing Up..." : "Sign Up"}
        </button>
      </form>

      <div className="relative my-8">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-200"></div>
        </div>

        <div className="relative flex justify-center">
          <span className="bg-white px-3 text-sm text-gray-400">OR</span>
        </div>
      </div>

      <p className="text-md text-center text-gray-600">
        Already have an account?{" "}
        <Link
          to="/login"
          className="text-blue-600 font-semibold hover:text-blue-800 hover:underline transition-colors"
        >
          Login
        </Link>
      </p>
    </div>
  );
}
