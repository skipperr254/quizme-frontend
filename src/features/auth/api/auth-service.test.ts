import { describe, expect, it } from "vitest"

import { toFriendlyAuthMessage } from "./auth-service"

describe("toFriendlyAuthMessage", () => {
  it("maps invalid credentials to friendly copy", () => {
    expect(toFriendlyAuthMessage(new Error("Invalid login credentials"))).toBe(
      "That email and password combination doesn't match our records.",
    )
  })

  it("maps an already-registered email to friendly copy", () => {
    expect(toFriendlyAuthMessage(new Error("User already registered"))).toBe(
      "An account with this email already exists. Try signing in instead.",
    )
  })

  it("falls back to a generic message for unrecognized errors", () => {
    expect(toFriendlyAuthMessage(new Error("Something exploded"))).toBe(
      "Something went wrong. Please try again.",
    )
  })

  it("handles non-Error values", () => {
    expect(toFriendlyAuthMessage("rate limit exceeded")).toBe(
      "Too many attempts. Wait a moment and try again.",
    )
  })
})
