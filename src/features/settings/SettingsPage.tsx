import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useAuthStore } from "@/store/auth-store";
import { z } from "zod";

const profileSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
});

const SettingsPage = () => {
  const user = useAuthStore((s) => s.user);
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    weeklyDigest: false,
    marketingEmails: false,
    twoFactor: false,
  });

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    const result = profileSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const togglePref = (key: keyof typeof preferences) => {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const inputClass =
    "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1";

  return (
    <DashboardLayout>
      <div className="animate-fade-in space-y-6 max-w-2xl">
        <div>
          <h1>Settings</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your account preferences
          </p>
        </div>

        {/* Profile Section */}
        <div className="rounded-lg border border-border bg-card p-6">
          <h3 className="mb-4">Profile</h3>
          <form onSubmit={handleProfileSave} className="space-y-4">
            <div>
              <label htmlFor="settings-name" className="block text-sm font-medium mb-1.5">
                Name
              </label>
              <input
                id="settings-name"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className={inputClass}
              />
              {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="settings-email" className="block text-sm font-medium mb-1.5">
                Email
              </label>
              <input
                id="settings-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                className={inputClass}
              />
              {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
            </div>
            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Save changes
              </button>
              {saved && (
                <span className="text-sm text-primary animate-fade-in">Saved successfully</span>
              )}
            </div>
          </form>
        </div>

        {/* Preferences Section */}
        <div className="rounded-lg border border-border bg-card p-6">
          <h3 className="mb-4">Preferences</h3>
          <div className="space-y-4">
            {([
              { key: "emailNotifications" as const, label: "Email notifications", desc: "Receive email notifications for important updates" },
              { key: "weeklyDigest" as const, label: "Weekly digest", desc: "Get a weekly summary of your activity" },
              { key: "marketingEmails" as const, label: "Marketing emails", desc: "Receive product news and feature updates" },
              { key: "twoFactor" as const, label: "Two-factor authentication", desc: "Add an extra layer of security to your account" },
            ]).map(({ key, label, desc }) => (
              <div key={key} className="flex items-center justify-between gap-4 py-2">
                <div>
                  <p className="text-sm font-medium">{label}</p>
                  <p className="text-xs text-muted-foreground">{desc}</p>
                </div>
                <button
                  role="switch"
                  aria-checked={preferences[key]}
                  onClick={() => togglePref(key)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                    preferences[key] ? "bg-primary" : "bg-input"
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-background transition-transform ${
                      preferences[key] ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Danger Zone */}
        <div className="rounded-lg border border-destructive/30 bg-card p-6">
          <h3 className="mb-2 text-destructive">Danger zone</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Permanently delete your account and all associated data.
          </p>
          <button className="inline-flex h-10 items-center justify-center rounded-md border border-destructive/30 px-4 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10">
            Delete account
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SettingsPage;
