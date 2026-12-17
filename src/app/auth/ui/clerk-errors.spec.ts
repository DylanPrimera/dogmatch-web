import { authErrorsFor, authMessages, clerkErrorCodes, isValidEmail } from "./clerk-errors";

describe("auth error mapping", () => {
  it("reads codes from a Clerk API response error", () => {
    expect(clerkErrorCodes({ errors: [{ code: "form_password_incorrect" }] })).toEqual(["form_password_incorrect"]);
  });

  it("shows the mockup message for wrong credentials", () => {
    expect(authErrorsFor("signin", ["form_password_incorrect"])).toEqual({ form: authMessages.wrongCredentials });
  });

  it("puts the short password message on the password field", () => {
    expect(authErrorsFor("signup", ["form_password_length_too_short"])).toEqual({ password: authMessages.shortPassword });
  });

  it("validates the email format", () => {
    expect(isValidEmail("nombre@correo.com")).toBe(true);
    expect(isValidEmail("nombre@correo")).toBe(false);
  });
});
