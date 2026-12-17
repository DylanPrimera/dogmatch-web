import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { Me } from "@/interfaces/user";
import { renderWithQuery } from "@/test/render-with-query";
import { EmailNotifications } from "./email-notifications";

const updateMe = vi.fn();

vi.mock("@/actions/users/update-me", () => ({ updateMe: (input: unknown) => updateMe(input) }));
vi.mock("@/actions/users/get-me", () => ({ getMe: vi.fn() }));

const me: Me = {
  id: "user-1",
  email: "dylan@example.com",
  role: "USER",
  municipality: null,
  hasLocation: false,
  whatsappNumber: null,
  activeDogId: "dog-1",
  notifyMatchEmail: true,
  notifyOfflineMessageEmail: true,
  onboardingStep: "DONE",
};

describe("EmailNotifications", () => {
  beforeEach(() => updateMe.mockReset());

  it("turns a switch off right away and keeps it when the API agrees", async () => {
    updateMe.mockResolvedValue({ ok: true, data: { ...me, notifyMatchEmail: false } });
    const user = userEvent.setup();
    renderWithQuery(<EmailNotifications me={me} />);
    const matches = screen.getByRole("switch", { name: /Nuevos matches/ });
    await user.click(matches);
    expect(matches).not.toBeChecked();
    expect(updateMe).toHaveBeenCalledWith({ notifyMatchEmail: false });
    await waitFor(() => expect(matches).not.toBeChecked());
  });

  it("reverts the switch when the API fails", async () => {
    let fail: (value: unknown) => void = () => undefined;
    updateMe.mockReturnValue(new Promise((resolve) => (fail = resolve)));
    const user = userEvent.setup();
    renderWithQuery(<EmailNotifications me={me} />);
    const offline = screen.getByRole("switch", { name: /Mensajes sin leer/ });
    await user.click(offline);
    expect(offline).not.toBeChecked();
    fail({ ok: false, error: { code: "INTERNAL_ERROR" } });
    await waitFor(() => expect(offline).toBeChecked());
  });
});
