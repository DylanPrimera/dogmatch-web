import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Composer } from "./composer";

const sentMessage = { id: "m1", body: "Hola", createdAt: "2026-12-09T15:00:00.000Z", mine: true };

describe("Composer", () => {
  it("counts characters up to 1000", async () => {
    render(<Composer onSend={vi.fn()} />);
    expect(screen.getByText("0/1000")).toBeInTheDocument();
    await userEvent.type(screen.getByRole("textbox", { name: "Mensaje" }), "Hola");
    expect(screen.getByText("4/1000")).toBeInTheDocument();
  });

  it("blocks sending past 1000 characters or with an empty message", () => {
    render(<Composer onSend={vi.fn()} />);
    const send = screen.getByRole("button", { name: "Enviar mensaje" });
    expect(send).toBeDisabled();
    fireEvent.change(screen.getByRole("textbox", { name: "Mensaje" }), { target: { value: "a".repeat(1000) } });
    expect(screen.getByText("1000/1000")).toBeInTheDocument();
    expect(send).toBeEnabled();
    fireEvent.change(screen.getByRole("textbox", { name: "Mensaje" }), { target: { value: "a".repeat(1001) } });
    expect(screen.getByText("1001/1000")).toBeInTheDocument();
    expect(send).toBeDisabled();
  });

  it("sends the message and clears the box", async () => {
    const onSend = vi.fn().mockResolvedValue({ ok: true, message: sentMessage });
    render(<Composer onSend={onSend} />);
    const box = screen.getByRole("textbox", { name: "Mensaje" });
    await userEvent.type(box, "Hola");
    await userEvent.click(screen.getByRole("button", { name: "Enviar mensaje" }));
    expect(onSend).toHaveBeenCalledWith("Hola");
    expect(box).toHaveValue("");
  });

  it("keeps the text and explains why it was not sent", async () => {
    const onSend = vi.fn().mockResolvedValue({ ok: false, code: "MESSAGE_RATE_LIMITED" });
    render(<Composer onSend={onSend} />);
    const box = screen.getByRole("textbox", { name: "Mensaje" });
    await userEvent.type(box, "Hola");
    await userEvent.click(screen.getByRole("button", { name: "Enviar mensaje" }));
    expect(box).toHaveValue("Hola");
    expect(await screen.findByText("Estás enviando mensajes muy rápido. Espera un momento e intenta de nuevo.")).toBeInTheDocument();
  });
});
