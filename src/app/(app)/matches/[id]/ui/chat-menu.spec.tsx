import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { render } from "@testing-library/react";
import { ChatMenu } from "./chat-menu";

describe("ChatMenu", () => {
  it("opens the block and report actions", async () => {
    const onBlock = vi.fn();
    const onReport = vi.fn();
    const user = userEvent.setup();
    render(<ChatMenu onUndo={vi.fn()} onBlock={onBlock} onReport={onReport} />);
    await user.click(screen.getByLabelText("Opciones del match"));
    await user.click(screen.getByRole("menuitem", { name: "Bloquear al dueño" }));
    expect(onBlock).toHaveBeenCalled();
    await user.click(screen.getByLabelText("Opciones del match"));
    await user.click(screen.getByRole("menuitem", { name: "Reportar" }));
    expect(onReport).toHaveBeenCalled();
  });
});
