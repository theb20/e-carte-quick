import React, { useState } from "react";

export default function ButtonGoogleNfc() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const detectIOS = () => {
    const ua = navigator.userAgent || "";
    const plat = navigator.platform || "";
    return /iPhone|iPad|iPod/i.test(ua) || /iPhone|iPad|iPod/i.test(plat) || (ua.includes("Macintosh") && navigator.maxTouchPoints > 1);
  };
  const detectAndroid = () => /Android/i.test(navigator.userAgent || "");
  const isIOS = detectIOS();
  const isAndroid = detectAndroid();
  const isMobile = isIOS || isAndroid;
  const testMode = import.meta.env.VITE_WALLET_TEST_MODE === "true";

  const handleAdd = async () => {
    setError("");
    setLoading(true);
    try {
      const url = isIOS ? (testMode ? "/api/apple-pass-test" : "/api/apple-pass") : (testMode ? "/api/google-pass-test" : "/api/google-pass");
      if (testMode) {
        window.location.href = url;
      } else {
        const resp = await fetch(url, { method: "HEAD" });
        if (resp.ok) {
          window.location.href = url;
        } else {
          setError("Erreur de création du pass. Réessaie plus tard.");
        }
      }
    } catch (e) {
      setError("Impossible de contacter le service Wallet.");
    } finally {
      setLoading(false);
    }
  };

  if (!isMobile) return null;
  return (
    <div className="flex flex-col items-center">
      <button
        onClick={handleAdd}
        disabled={loading}
        className="flex items-center gap-2 bg-black text-white px-4 py-3 rounded-xl active:scale-95 transition-all disabled:opacity-60"
      >
        <img
          src={isIOS ? "/icons/apple.svg" : "/icons/google.svg"}
          alt="wallet"
          className="w-6 h-6"
        />
        <span>{loading ? "Vérification…" : "Ajouter à mon Wallet"}</span>
      </button>
      {error && !testMode && (
        <div className="mt-2 flex flex-col items-center gap-2">
          <p className="text-sm text-red-500">{error}</p>
          {isIOS && (
            <a
              href="/api/apple-pass-test"
              className="text-sm px-3 py-2 rounded-md bg-white text-black border"
            >
              Mode test Apple
            </a>
          )}
          {isAndroid && (
            <a
              href="/api/google-pass-test"
              className="text-sm px-3 py-2 rounded-md bg-white text-black border"
            >
              Mode test Google
            </a>
          )}
        </div>
      )}
    </div>
  );
}
