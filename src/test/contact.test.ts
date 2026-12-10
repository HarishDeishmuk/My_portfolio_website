import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact";

const valid = {
  name: "Asha Rao",
  email: "asha@example.com",
  subject: "Internship opportunity",
  message: "Hello Harish, we would like to talk to you.",
};

describe("contact form validation", () => {
  it("accepts a complete message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects an invalid email address", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("requires name, subject and message", () => {
    for (const field of ["name", "subject", "message"] as const) {
      expect(contactSchema.safeParse({ ...valid, [field]: "   " }).success).toBe(false);
    }
  });
});
