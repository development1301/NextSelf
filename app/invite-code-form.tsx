"use client";

import { useState } from "react";
import { submitInviteCode } from "./actions";

export default function InviteCodeForm() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function action(formData: FormData) {
    setLoading(true);
    setError("");
    const res = await submitInviteCode(formData);
    if (res?.error) {
      setError(res.error);
      setLoading(false);
    } else {
      window.location.reload();
    }
  }

  return (
    <div className="invite-bg" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
      <form 
        action={action} 
        style={{ width: "100%", maxWidth: "440px", backgroundColor: "rgba(255, 255, 255, 0.9)", backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)", padding: "48px 40px", borderRadius: "24px", boxShadow: "0 30px 60px rgba(0, 0, 0, 0.3)", border: "1px solid rgba(255, 255, 255, 0.4)", display: "flex", flexDirection: "column", gap: "32px", alignItems: "center" }}
      >
        <div className="brand" style={{ margin: "0 auto", gap: "16px" }}>
          <div className="brand-mark" style={{ width: "56px", height: "56px", fontSize: "22px", borderRadius: "16px" }}>
            N<span>S</span>
          </div>
          <div className="brand-words" style={{ textAlign: "left" }}>
            <strong style={{ fontSize: "28px" }}>NextSelf</strong>
            <small style={{ fontSize: "10px" }}>Advisory | Coaching</small>
          </div>
        </div>

        <div style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: "8px" }}>
          <h1 style={{ margin: 0, fontSize: "24px", letterSpacing: "-0.03em", color: "var(--navy)", fontWeight: 700 }}>Private Access</h1>
          <p style={{ margin: 0, fontSize: "15px", color: "var(--muted)", lineHeight: "1.5" }}>This portal is invite-only. Please enter your access code to continue.</p>
        </div>
        
        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "8px" }}>
          <input 
            type="password" 
            name="code"
            required
            autoFocus
            placeholder="Enter invite code"
            style={{ width: "100%", padding: "16px 20px", borderRadius: "12px", border: "1px solid var(--line)", backgroundColor: "var(--soft)", color: "var(--navy)", fontSize: "16px", outline: "none", transition: "all 0.2s" }}
            onFocus={(e) => { e.target.style.borderColor = "var(--amber)"; e.target.style.boxShadow = "0 0 0 4px rgba(240,165,0,0.15)"; }}
            onBlur={(e) => { e.target.style.borderColor = "var(--line)"; e.target.style.boxShadow = "none"; }}
          />
          {error && <p style={{ margin: 0, color: "#d93025", fontSize: "14px", textAlign: "center", marginTop: "4px", fontWeight: 500 }}>{error}</p>}
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="a-button a-button-navy"
          style={{ width: "100%", height: "56px", borderRadius: "12px", fontSize: "14px" }}
        >
          {loading ? "Verifying..." : "Enter Site"}
        </button>
      </form>
    </div>
  );
}
