"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

/* -------------------------------------------------------
   ASSETS: Simple SVGs for visual polish
------------------------------------------------------- */
const LockIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ color: "#6366f1" }}
  >
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
);

const EmailIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#9ca3af"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
    <polyline points="22,6 12,13 2,6"></polyline>
  </svg>
);

const KeyIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#9ca3af"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
);

/* -------------------------------------------------------
   COMPONENT: InputField (Redesigned)
------------------------------------------------------- */
function InputField({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  icon,
}: {
  label: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  icon?: React.ReactNode;
}) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <label
        style={{
          fontSize: "13px",
          fontWeight: "600",
          color: "#cbd5e1",
          letterSpacing: "0.5px",
          textTransform: "uppercase",
        }}
      >
        {label}
      </label>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          padding: "0 16px",
          height: "50px",
          borderRadius: "12px",
          border: isFocused ? "1px solid #6366f1" : "1px solid #334155",
          backgroundColor: "#0f172a",
          transition: "all 0.2s ease",
          boxShadow: isFocused ? "0 0 0 4px rgba(99, 102, 241, 0.1)" : "none",
        }}
      >
        {icon && <div>{icon}</div>}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          required
          style={{
            flex: 1,
            background: "transparent",
            border: "none",
            color: "white",
            fontSize: "15px",
            outline: "none",
          }}
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------
   COMPONENT: Button (Redesigned)
------------------------------------------------------- */
function Button({
  text,
  type = "button",
  disabled,
}: {
  text: string;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      style={{
        marginTop: "10px",
        padding: "16px",
        width: "100%",
        borderRadius: "12px",
        background: disabled
          ? "#475569"
          : "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
        border: "none",
        cursor: disabled ? "not-allowed" : "pointer",
        color: "white",
        fontWeight: "600",
        fontSize: "16px",
        letterSpacing: "0.5px",
        transition: "transform 0.1s ease, box-shadow 0.2s ease",
        boxShadow: disabled ? "none" : "0 10px 20px -10px rgba(99, 102, 241, 0.5)",
      }}
      onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
      onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      {text}
    </button>
  );
}

/* -------------------------------------------------------
   MAIN LOGIN PAGE
------------------------------------------------------- */
export default function AdminLoginPage() {
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get("email") || "";
  const [email, setEmail] = useState<string>(initialEmail);
  const [password, setPassword] = useState<string>("");
  const [rememberMe, setRememberMe] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "";
      const res = await fetch(`${API_BASE_URL}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      const userRole = data.user?.role || "admin";
      console.log("✅ Credentials accepted. Redirecting to OTP...");
      
      router.push(
        `/admin/otp?email=${encodeURIComponent(email)}&role=${encodeURIComponent(
          userRole
        )}`
      );
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  /* -------------------- STYLES ---------------------- */
  const pageBackgroundStyle: React.CSSProperties = {
    minHeight: "100vh",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "radial-gradient(circle at 50% -20%, #2e3b55, #020617)",
    fontFamily: "'Inter', sans-serif",
    padding: "20px",
    position: "relative",
    overflow: "hidden",
  };

  const cardStyle: React.CSSProperties = {
    width: "100%",
    maxWidth: "440px",
    padding: "40px",
    borderRadius: "24px",
    backgroundColor: "rgba(30, 41, 59, 0.4)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
    zIndex: 10,
  };

  const blobStyle = (color: string, top: string, left: string): React.CSSProperties => ({
    position: "absolute",
    width: "300px",
    height: "300px",
    background: color,
    borderRadius: "50%",
    filter: "blur(80px)",
    opacity: 0.4,
    top: top,
    left: left,
    zIndex: 1,
    animation: "pulse 10s infinite alternate",
  });

  return (
    <div style={pageBackgroundStyle}>
      <div style={blobStyle("#4f46e5", "-100px", "20%")}></div>
      <div style={blobStyle("#ec4899", "80%", "70%")}></div>

      <div style={cardStyle}>
        {/* HEADER SECTION */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              background: "rgba(99, 102, 241, 0.1)",
              marginBottom: "20px",
            }}
          >
            <LockIcon />
          </div>
          <h1 style={{ margin: 0, fontSize: "28px", fontWeight: "700", color: "#fff" }}>
            Admin Portal
          </h1>
          <p style={{ margin: "10px 0 0", color: "#94a3b8", fontSize: "15px" }}>
            Secure login for authorized personnel
          </p>
        </div>

        {/* FORM SECTION */}
        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {error && (
            <div
              style={{
                padding: "12px",
                borderRadius: "8px",
                backgroundColor: "rgba(239, 68, 68, 0.15)",
                border: "1px solid rgba(239, 68, 68, 0.3)",
                color: "#fca5a5",
                fontSize: "14px",
                textAlign: "center",
              }}
            >
              {error}
            </div>
          )}

          <InputField
            label="Email"
            type="email"
            placeholder="admin@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={<EmailIcon />}
          />

          <InputField
            label="Password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            icon={<KeyIcon />}
          />

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "14px" }}>
            <label style={{ display: "flex", alignItems: "center", cursor: "pointer", color: "#cbd5e1" }}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{
                  marginRight: "8px",
                  accentColor: "#6366f1",
                  width: "16px",
                  height: "16px",
                }}
              />
              Remember me
            </label>

            <a
              href="#"
              style={{
                color: "#818cf8",
                textDecoration: "none",
                fontWeight: "500",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#a5b4fc")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#818cf8")}
            >
              Forgot password?
            </a>
          </div>

          <Button
            text={loading ? "Authenticating..." : "Sign In"}
            type="submit"
            disabled={loading}
          />
        </form>

        {/* --- ADDED: SIGN UP LINK --- */}
        <div style={{ marginTop: "24px", textAlign: "center", fontSize: "14px", color: "#94a3b8" }}>
          Don&apos;t have an account?{" "}
          <span
            style={{
              color: "#818cf8",
              cursor: "pointer",
              fontWeight: "600",
              transition: "color 0.2s",
            }}
            onClick={() => router.push("/registration")}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#a5b4fc")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#818cf8")}
          >
            Sign Up
          </span>
        </div>

        <div style={{ marginTop: "30px", textAlign: "center", fontSize: "13px", color: "#64748b" }}>
          © {new Date().getFullYear()} Admin Dashboard. All rights reserved.
        </div>
      </div>
    </div>
  );
}