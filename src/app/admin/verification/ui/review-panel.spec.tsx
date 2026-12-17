import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { VerificationQueueItem } from "@/interfaces/verification";
import { renderWithQuery } from "@/test/render-with-query";
import { ReviewPanel } from "./review-panel";

const reviewDocument = vi.fn();

vi.mock("@/actions/admin/review-document", () => ({ reviewDocument: (id: string, input: unknown) => reviewDocument(id, input) }));

const card: VerificationQueueItem = {
  id: "doc-1",
  type: "VACCINATION_CARD",
  status: "PENDING",
  format: "IMAGE",
  createdAt: "2026-12-08T10:00:00.000Z",
  hoursWaiting: 31,
  overTarget: false,
  ownerEmail: "luna.duena@correo.com",
  ownerLabel: "Dueño de Luna",
  dog: { id: "dog-1", name: "Luna", breedName: "Golden Retriever", sex: "FEMALE", birthDate: "2024-03-14", photoUrl: null },
};

async function checkAll(user: ReturnType<typeof userEvent.setup>) {
  for (const box of screen.getAllByRole("checkbox")) await user.click(box);
}

describe("ReviewPanel", () => {
  beforeEach(() => reviewDocument.mockReset());

  it("approves a card only after checking the data and writing the expiry", async () => {
    reviewDocument.mockResolvedValue({ ok: true, data: { ...card, status: "APPROVED" } });
    const onReviewed = vi.fn();
    const user = userEvent.setup();
    renderWithQuery(<ReviewPanel document={card} onReviewed={onReviewed} />);
    expect(screen.getByText("14 mar 2024")).toBeInTheDocument();
    const approve = screen.getByRole("button", { name: "Aprobar" });
    expect(approve).toBeDisabled();
    await checkAll(user);
    expect(approve).toBeDisabled();
    await user.type(screen.getByLabelText("Vigente hasta"), "2027-05-12");
    expect(approve).toBeEnabled();
    await user.click(approve);
    expect(reviewDocument).toHaveBeenCalledWith("doc-1", { decision: "APPROVE", validUntil: "2027-05-12" });
    expect(onReviewed).toHaveBeenCalledWith("Aprobaste el carné de vacunas de Luna. Verá la insignia al instante.");
  });

  it("approves a pedigree without an expiry date", async () => {
    reviewDocument.mockResolvedValue({ ok: true, data: { ...card, type: "PEDIGREE", status: "APPROVED" } });
    const user = userEvent.setup();
    renderWithQuery(<ReviewPanel document={{ ...card, type: "PEDIGREE", format: "PDF" }} onReviewed={vi.fn()} />);
    expect(screen.queryByLabelText("Vigente hasta")).not.toBeInTheDocument();
    await checkAll(user);
    await user.click(screen.getByRole("button", { name: "Aprobar" }));
    expect(reviewDocument).toHaveBeenCalledWith("doc-1", { decision: "APPROVE" });
  });

  it("asks for a reason to reject", async () => {
    reviewDocument.mockResolvedValue({ ok: true, data: { ...card, status: "REJECTED" } });
    const user = userEvent.setup();
    renderWithQuery(<ReviewPanel document={card} onReviewed={vi.fn()} />);
    await user.click(screen.getByRole("button", { name: "Rechazar con motivo" }));
    expect(screen.getByRole("heading", { name: "Rechazar el documento de Luna" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Rechazar" }));
    expect(screen.getByText("Escribe el motivo para poder rechazar.")).toBeInTheDocument();
    expect(reviewDocument).not.toHaveBeenCalled();
    await user.type(screen.getByLabelText("Motivo"), "No se lee la fecha");
    await user.click(screen.getByRole("button", { name: "Rechazar" }));
    expect(reviewDocument).toHaveBeenCalledWith("doc-1", { decision: "REJECT", reason: "No se lee la fecha" });
  });
});
