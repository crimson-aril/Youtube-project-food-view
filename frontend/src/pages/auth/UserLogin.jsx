import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import AuthLayout, { AccountSwitcher } from "../../components/AuthLayout";
import {
  AuthField,
  FormError,
  primaryButtonClassName,
} from "../../components/FormField";
import API_BASE_URL from "../../api";

const UserLogin = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const email = e.target.email.value.trim();
    const password = e.target.password.value;

    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/auth/user/login`,
        {
          email,
          password,
        },
        { withCredentials: true },
      );

      console.log(response.data);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password.");
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to continue your food journey."
      headingId="user-login-title"
      footer={
        <>
          New here? <Link className="font-semibold" to="/user/register">Create account</Link>
        </>
      }
    >
      <AccountSwitcher mode="login" />
      <form className="grid gap-4" onSubmit={handleSubmit} noValidate>
        <FormError>{error}</FormError>
        <AuthField
          id="email"
          name="email"
          label="Email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          required
        />
        <AuthField
          id="password"
          name="password"
          label="Password"
          type="password"
          placeholder="••••••••"
          autoComplete="current-password"
          required
        />
        <button className={primaryButtonClassName} type="submit">
          Sign In
        </button>
      </form>
    </AuthLayout>
  );
};

export default UserLogin;
