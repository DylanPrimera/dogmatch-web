import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ApiErrorPanel } from "./api-error-panel";

const signOut = vi.fn(async () => undefined);

vi.mock("@clerk/nextjs", () => ({ useClerk: () => ({ signOut }) }));

function error(code: string) {
  return { statusCode: 401, code, message: "", details: [] };
}

describe("ApiErrorPanel", () => {
  beforeEach(() => signOut.mockClear());

  it("shows the session validation message and signs out to the login page", async () => {
    render(<ApiErrorPanel error={error("SESSION_VALIDATION_FAILED")} />);
    expect(screen.getByRole("alert")).toHaveTextContent("No pudimos validar tu sesión");
    await userEvent.click(screen.getByRole("button", { name: "Cerrar sesión" }));
    expect(signOut).toHaveBeenCalledWith({ redirectUrl: "/auth/login" });
  });

  it("signs out automatically once for a deleted account", async () => {
    render(<ApiErrorPanel error={error("ACCOUNT_DELETED")} />);
    await waitFor(() => expect(signOut).toHaveBeenCalledWith({ redirectUrl: "/auth/login" }));
    expect(signOut).toHaveBeenCalledTimes(1);
  });

  it("shows the message for other errors", () => {
    render(<ApiErrorPanel error={error("API_UNAVAILABLE")} />);
    expect(screen.getByRole("alert")).toHaveTextContent("No pudimos conectarnos");
    expect(signOut).not.toHaveBeenCalled();
  });
});
