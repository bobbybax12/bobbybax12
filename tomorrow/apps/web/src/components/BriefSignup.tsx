"use client";

import { useState } from "react";

export function BriefSignup() {
  const [sent, setSent] = useState(false);
  if (sent) {
    return (
      <p className="brief-done" role="status">
        Thanks. This is a demo, so no address was stored and nothing will be sent.
      </p>
    );
  }
  return (
    <form
      className="brief-form"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <label className="sr-only" htmlFor="brief-email">
        Email address
      </label>
      <input id="brief-email" type="email" required placeholder="Enter your email" autoComplete="email" />
      <button type="submit" className="btn btn-sq">
        Subscribe
      </button>
    </form>
  );
}
