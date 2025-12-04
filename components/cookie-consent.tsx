"use client";

import * as React from "react";

export default function CookieConsent() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    try {
      const seen = localStorage.getItem("cookie-consent");
      if (!seen) setVisible(true);
    } catch {}
  }, []);

  function accept() {
    try {
      localStorage.setItem("cookie-consent", "accepted");
    } catch {}
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50">
      <div className="mx-auto max-w-6xl px-4 pb-4">
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-sm text-slate-700">
            We use cookies to improve your experience and understand site usage.
            By using our site, you agree to our cookie policy.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="text-sm underline text-slate-700 hover:text-slate-900"
            >
              Learn more
            </a>
            <button
              onClick={accept}
              className="inline-flex rounded-md bg-slate-900 text-white px-3 py-1.5 text-sm hover:bg-slate-800"
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
