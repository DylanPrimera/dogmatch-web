import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { seriousViolations } from "@/test/axe";
import { renderWithQuery } from "@/test/render-with-query";
import { BlockDialog } from "./block-dialog";
import { ChatMenu } from "./chat-menu";
import { Composer } from "./composer";
import { MessageList } from "./message-list";
import { ReportDialog } from "./report-dialog";

vi.mock("@/actions/moderation/report-owner", () => ({ reportOwner: vi.fn() }));

describe("Chat accessibility", () => {
  it("has no serious violations in the conversation and the composer", async () => {
    const now = new Date().toISOString();
    const { container } = render(
      <div>
        <MessageList
          otherOwnerLabel="Dueño de Max"
          hasOlder
          loadingOlder={false}
          onLoadOlder={vi.fn()}
          messages={[
            { id: "m1", body: "Hola", createdAt: now, mine: false },
            { id: "m2", body: "¿Cómo va?", createdAt: now, mine: true },
          ]}
        />
        <Composer onSend={vi.fn()} />
      </div>,
    );
    expect(await seriousViolations(container)).toEqual([]);
  });

  it("has no serious violations in the open menu", async () => {
    const user = userEvent.setup();
    const { container } = render(<ChatMenu onUndo={vi.fn()} onBlock={vi.fn()} onReport={vi.fn()} />);
    await user.click(screen.getByLabelText("Opciones del match"));
    expect(await seriousViolations(container)).toEqual([]);
  });

  it("has no serious violations in the report and block dialogs", async () => {
    const report = renderWithQuery(<ReportDialog open matchId="match-1" otherDogName="Max" onClose={vi.fn()} onReported={vi.fn()} />);
    expect(await seriousViolations(report.baseElement)).toEqual([]);
    report.unmount();
    const block = render(<BlockDialog open otherDogName="Max" pending={false} errorCode={null} onConfirm={vi.fn()} onClose={vi.fn()} />);
    expect(await seriousViolations(block.baseElement)).toEqual([]);
  });
});
