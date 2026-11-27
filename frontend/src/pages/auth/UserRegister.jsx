import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import AuthLayout, { AccountSwitcher } from "../../components/AuthLayout";
import {
  AuthField,
  FormError,
  primaryButtonClassName,
  twoColumnFieldClassName,
} from "../../components/FormField";
import API_BASE_URL from "../../api";

const UserRegister = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const firstName = e.target.firstName.value.trim();
    const lastName = e.target.lastName.value.trim();
    const email = e.target.email.value.trim();
    const password = e.target.password.value;

    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/auth/user/register`,
        {
          fullName: `${firstName} ${lastName}`.trim(),
          email,
          password,
        },
        {
          withCredentials: true,
        },
      );

      console.log(response.data);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join to explore and enjoy delicious meals."
      headingId="user-register-title"
      footer={
        <>
          Already have an account? <Link className="font-semibold" to="/user/login">Sign in</Link>
        </>
      }
    >
      <AccountSwitcher mode="register" />
      <form className="grid gap-4" onSubmit={handleSubmit} noValidate>
        <FormError>{error}</FormError>
        <div className={twoColumnFieldClassName}>
          <AuthField
            id="firstName"
            name="firstName"
            label="First Name"
            placeholder="Jane"
            autoComplete="given-name"
            required
          />
          <AuthField
            id="lastName"
            name="lastName"
            label="Last Name"
            placeholder="Doe"
            autoComplete="family-name"
            required
          />
        </div>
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
          autoComplete="new-password"
          required
        />
        <button className={primaryButtonClassName} type="submit">
          Sign Up
        </button>
      </form>
    </AuthLayout>
  );
};

export default UserRegister;
