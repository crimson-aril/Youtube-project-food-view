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

const FoodPartnerRegister = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const businessName = e.target.businessName.value.trim();
    const contactName = e.target.contactName.value.trim();
    const phone = e.target.phone.value.trim();
    const email = e.target.email.value.trim();
    const password = e.target.password.value;
    const address = e.target.address.value.trim();

    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/auth/food-partner/register`,
        {
          name: businessName,
          contactName,
          phone,
          email,
          password,
          address,
        },
        { withCredentials: true },
      );

      console.log(response.data);
      navigate("/", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed. Please try again.",
      );
    }
  };

  return (
    <AuthLayout
      title="Partner sign up"
      subtitle="Grow your business with our platform."
      headingId="partner-register-title"
      footer={
        <>
          Already a partner?{" "}
          <Link className="font-semibold" to="/food-partner/login">Sign in</Link>
        </>
      }
    >
      <AccountSwitcher mode="register" />
      <form className="grid gap-4" onSubmit={handleSubmit} noValidate>
        <FormError>{error}</FormError>
        <AuthField
          id="businessName"
          name="businessName"
          label="Business Name"
          placeholder="Tasty Bites"
          autoComplete="organization"
          required
        />
        <div className={twoColumnFieldClassName}>
          <AuthField
            id="contactName"
            name="contactName"
            label="Contact Name"
            placeholder="Jane Doe"
            autoComplete="name"
            required
          />
          <AuthField
            id="phone"
            name="phone"
            label="Phone"
            placeholder="+1 555 123 4567"
            autoComplete="tel"
            required
          />
        </div>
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
          placeholder="Create password"
          autoComplete="new-password"
          required
        />
        <AuthField
          id="address"
          name="address"
          label="Address"
          placeholder="123 Market Street"
          autoComplete="street-address"
          required
        />
        <p className="-mt-2 text-xs leading-tight text-muted-ink">
          Full address helps customers find you faster.
        </p>
        <button className={primaryButtonClassName} type="submit">
          Create Partner Account
        </button>
      </form>
    </AuthLayout>
  );
};

export default FoodPartnerRegister;
