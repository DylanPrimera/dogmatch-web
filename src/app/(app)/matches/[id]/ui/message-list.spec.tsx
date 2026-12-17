import { render, screen } from "@testing-library/react";
import { MessageList } from "./message-list";

const base = { otherOwnerLabel: "Dueño de Max", hasOlder: false, loadingOlder: false, onLoadOlder: vi.fn() };

describe("MessageList", () => {
  it("renders what the owner wrote as text, never as HTML", () => {
    const body = '<img src=x onerror="alert(1)"> Hola';
    const { container } = render(<MessageList {...base} messages={[{ id: "m1", body, createdAt: new Date().toISOString(), mine: false }]} />);
    expect(screen.getByText(body)).toBeInTheDocument();
    expect(container.querySelector("img")).toBeNull();
  });

  it("invites to write the first message when the chat is empty", () => {
    render(<MessageList {...base} messages={[]} />);
    expect(screen.getByText("Hicieron match. Escribe el primer mensaje.")).toBeInTheDocument();
  });

  it("separates the days and tells who wrote each message", () => {
    const now = new Date();
    render(
      <MessageList
        {...base}
        messages={[
          { id: "m1", body: "Hola", createdAt: new Date(now.getTime() - 86_400_000 * 3).toISOString(), mine: false },
          { id: "m2", body: "¿Cómo va?", createdAt: now.toISOString(), mine: true },
        ]}
      />,
    );
    expect(screen.getByText("Hoy")).toBeInTheDocument();
    expect(screen.getByText("Dueño de Max:", { exact: false })).toBeInTheDocument();
    expect(screen.getByText("Tú:", { exact: false })).toBeInTheDocument();
  });
});
