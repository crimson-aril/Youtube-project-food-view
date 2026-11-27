export const formControlClassName =
  "w-full min-w-0 appearance-none rounded-control border border-line bg-panel-alt px-3 py-2.5 text-ink outline-none transition-[border-color,background-color,box-shadow] duration-150 placeholder:text-muted-ink/70 focus-visible:border-brand focus-visible:bg-panel focus-visible:ring-[3px] focus-visible:ring-brand/50";

export const primaryButtonClassName =
  "inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-control border-0 bg-brand px-4 py-3 font-semibold tracking-[0.3px] text-white transition-[background-color,transform,box-shadow,opacity] duration-150 hover:bg-brand-hover hover:text-white active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-hover disabled:cursor-not-allowed disabled:opacity-75";

export const twoColumnFieldClassName =
  "grid grid-cols-2 gap-4 max-[480px]:grid-cols-1";

const FormField = ({
  id,
  label,
  children,
  className = "",
  labelClassName = "",
}) => (
  <div className={`grid gap-1.5 ${className}`}>
    <label
      className={`text-xs font-semibold uppercase tracking-[0.07em] text-muted-ink ${labelClassName}`}
      htmlFor={id}
    >
      {label}
    </label>
    {children}
  </div>
);

export const AuthField = ({ id, label, ...inputProps }) => (
  <FormField id={id} label={label}>
    <input id={id} className={formControlClassName} {...inputProps} />
  </FormField>
);

export const FormError = ({ children }) =>
  children ? (
    <p className="text-xs leading-tight text-alert" role="alert">
      {children}
    </p>
  ) : null;

export default FormField;
