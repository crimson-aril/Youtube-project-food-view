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

const FoodPartnerLogin = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const email = e.target.email.value.trim();
    const password = e.target.password.value;

    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/auth/food-partner/login`,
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
      title="Partner login"
      subtitle="Access your dashboard and manage orders."
      headingId="partner-login-title"
      footer={
        <>
          New partner?{" "}
          <Link className="font-semibold" to="/food-partner/register">Create an account</Link>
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
          placeholder="business@example.com"
          autoComplete="email"
          required
        />
        <AuthField
          id="password"
          name="password"
          label="Password"
          type="password"
          placeholder="Password"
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

export default FoodPartnerLogin;
