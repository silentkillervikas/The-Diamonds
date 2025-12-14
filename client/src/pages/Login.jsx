// client/src/pages/Login.jsx
// User login page.

import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Login = () => {
  const { login, loading } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const onSubmit = async (data) => {
    try {
      await login({
        email: data.email.trim(),
        password: data.password,
      });
      navigate(from, { replace: true });
    } catch (err) {
      // You can show a toast or inline message for invalid credentials
      console.error("Login failed", err);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md border border-slate-200 dark:border-slate-800 rounded-xl p-6 bg-white dark:bg-slate-900 shadow-sm">
        <h1 className="text-xl font-semibold mb-2">Welcome back</h1>
        <p className="text-xs text-slate-500 mb-4">
          Log in to view your orders, manage your account, and continue
          shopping.
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4 text-sm"
          noValidate
        >
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-medium mb-1"
            >
              Email address
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address",
                },
              })}
              className="w-full border border-slate-300 dark:border-slate-700 rounded px-3 py-2 text-sm bg-white dark:bg-slate-950"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-medium mb-1"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
              className="w-full border border-slate-300 dark:border-slate-700 rounded px-3 py-2 text-sm bg-white dark:bg-slate-950"
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting || loading}
            className="w-full mt-2 px-4 py-2 rounded bg-primary text-white text-sm font-medium disabled:opacity-60"
          >
            {isSubmitting || loading ? "Logging in..." : "Log in"}
          </button>
        </form>

        <div className="mt-4 text-xs text-slate-500 flex flex-col gap-2">
          <button
            type="button"
            className="self-start text-primary"
            // Wire this to a real password reset flow when implemented
          >
            Forgot your password?
          </button>
          <p>
            Don&apos;t have an account?{" "}
            <Link to="/register" className="text-primary">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
