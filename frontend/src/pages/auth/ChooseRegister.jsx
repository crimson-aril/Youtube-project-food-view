import { Link } from "react-router-dom";
import AuthLayout from "../../components/AuthLayout";
import { primaryButtonClassName } from "../../components/FormField";

const ChooseRegister = () => {
  return (
    <AuthLayout
      title="Register"
      subtitle="Pick how you want to join the platform."
      headingId="choose-register-title"
      footer={
        <>
          Already have an account?{" "}
          <Link className="font-semibold" to="/user/login">Sign in</Link>
        </>
      }
    >
      <div className="grid gap-4">
        <Link className={`${primaryButtonClassName} no-underline`} to="/user/register">
          Register as normal user
        </Link>
        <Link
          className="inline-flex items-center justify-center rounded-control border border-line bg-panel-alt px-4 py-3 font-semibold text-ink no-underline transition-colors hover:bg-panel hover:text-ink focus-visible:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          to="/food-partner/register"
        >
          Register as food partner
        </Link>
      </div>
    </AuthLayout>
  );
};

export default ChooseRegister;
