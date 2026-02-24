import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuthStore } from "@/store/auth-store";
import { z } from "zod";

const registerSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  password: z.string().min(8, "Password must be at least 8 characters").max(128),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

const RegisterPage = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const register = useAuthStore((s) => s.register);
  const navigate = useNavigate();

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = registerSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setLoading(true);
    try {
      await register(result.data.name, result.data.email, result.data.password);
      navigate("/dashboard");
    } catch {
      setErrors({ form: "Registration failed." });
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1";

  return (
    <div className="flex min-h-screen items-center justify-center bg-secondary px-4">
      <div className="w-full max-w-sm animate-fade-in">
        <div className="rounded-lg border border-border bg-card p-8">
          <h1 className="mb-1 text-center">Create account</h1>
          <p className="mb-6 text-center text-sm text-muted-foreground">
            Fill in the details to get started
          </p>

          {errors.form && (
            <div className="mb-4 rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {errors.form}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {(["name", "email", "password", "confirmPassword"] as const).map((field) => (
              <div key={field}>
                <label htmlFor={field} className="block text-sm font-medium mb-1.5 capitalize">
                  {field === "confirmPassword" ? "Confirm password" : field}
                </label>
                <input
                  id={field}
                  type={field.includes("assword") ? "password" : field === "email" ? "email" : "text"}
                  value={form[field]}
                  onChange={update(field)}
                  className={inputClass}
                  placeholder={
                    field === "name" ? "Your name" :
                    field === "email" ? "you@example.com" :
                    field === "password" ? "Create a password" :
                    "Repeat your password"
                  }
                  autoComplete={
                    field === "email" ? "email" :
                    field === "name" ? "name" :
                    field === "password" ? "new-password" : "new-password"
                  }
                />
                {errors[field] && (
                  <p className="mt-1 text-xs text-destructive">{errors[field]}</p>
                )}
              </div>
            ))}

            <button
              type="submit"
              disabled={loading}
              className="flex h-10 w-full items-center justify-center rounded-md bg-primary text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
            >
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className="mt-4 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="font-medium text-primary hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
