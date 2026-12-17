import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithQuery } from "@/test/render-with-query";
import { ReportDialog } from "./report-dialog";

const reportOwner = vi.fn();

vi.mock("@/actions/moderation/report-owner", () => ({ reportOwner: (input: unknown) => reportOwner(input) }));

function renderDialog(onReported = vi.fn()) {
  renderWithQuery(<ReportDialog open matchId="match-1" otherDogName="Max" onClose={vi.fn()} onReported={onReported} />);
  return onReported;
}

describe("ReportDialog", () => {
  beforeEach(() => reportOwner.mockReset());

  it("shows the six reasons", () => {
    renderDialog();
    expect(screen.getByRole("heading", { name: "Reportar al dueño de Max" })).toBeInTheDocument();
    expect(screen.getAllByRole("radio")).toHaveLength(6);
    expect(screen.queryByLabelText("Cuéntanos qué pasó")).not.toBeInTheDocument();
  });

  it("asks for the details when the reason is Otro", async () => {
    const user = userEvent.setup();
    renderDialog();
    await user.click(screen.getByRole("radio", { name: "Otro" }));
    await user.click(screen.getByRole("button", { name: "Enviar reporte" }));
    expect(screen.getByText("Cuéntanos qué pasó.")).toBeInTheDocument();
    expect(reportOwner).not.toHaveBeenCalled();
    await user.type(screen.getByLabelText("Cuéntanos qué pasó"), "Pide dinero");
    reportOwner.mockResolvedValue({ ok: true, data: { id: "report-1" } });
    await user.click(screen.getByRole("button", { name: "Enviar reporte" }));
    expect(reportOwner).toHaveBeenCalledWith({ matchId: "match-1", reason: "OTHER", details: "Pide dinero" });
  });

  it("sends the chosen reason and tells the chat", async () => {
    reportOwner.mockResolvedValue({ ok: true, data: { id: "report-1" } });
    const user = userEvent.setup();
    const onReported = renderDialog();
    await user.click(screen.getByRole("radio", { name: "Acoso o mensajes ofensivos" }));
    await user.click(screen.getByRole("button", { name: "Enviar reporte" }));
    expect(reportOwner).toHaveBeenCalledWith({ matchId: "match-1", reason: "HARASSMENT_OR_OFFENSIVE_MESSAGES" });
    expect(onReported).toHaveBeenCalled();
  });

  it("shows the daily limit in Spanish", async () => {
    reportOwner.mockResolvedValue({ ok: false, error: { code: "REPORT_LIMIT_REACHED" } });
    const user = userEvent.setup();
    renderDialog();
    await user.click(screen.getByRole("radio", { name: "Maltrato animal" }));
    await user.click(screen.getByRole("button", { name: "Enviar reporte" }));
    expect(await screen.findByText("Llegaste al límite de 5 reportes por día. Intenta mañana.")).toBeInTheDocument();
  });
});
