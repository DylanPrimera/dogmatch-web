import { clerk, setupClerkTestingToken } from "@clerk/testing/playwright";
import { expect, test, type Browser, type Page } from "@playwright/test";

const tinyJpeg = Buffer.from(
  "/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wAARCABAAEADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDVoooriO8KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//9k=",
  "base64",
);

interface Owner {
  email: string;
  dogName: string;
  sex: "Hembra" | "Macho";
}

function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name}`);
  return value;
}

async function signedInPage(browser: Browser, email: string): Promise<Page> {
  const context = await browser.newContext();
  const page = await context.newPage();
  await setupClerkTestingToken({ page });
  await page.goto("/auth/login");
  await clerk.signIn({ page, emailAddress: email });
  return page;
}

async function completeOnboarding(page: Page, owner: Owner): Promise<void> {
  await page.goto("/onboarding");
  await expect(page).toHaveURL(/\/onboarding\/legal/);
  for (const checkbox of await page.getByRole("checkbox").all()) await checkbox.check();
  await page.getByRole("button", { name: /Aceptar y continuar/ }).click();

  await expect(page).toHaveURL(/\/onboarding\/profile/);
  await page.getByLabel("Ciudad o municipio").fill("Cartagena de Indias");
  await expect(page.getByRole("option", { name: /Cartagena de Indias/ })).toBeVisible();
  await page.getByLabel("Ciudad o municipio").press("Enter");
  await page.getByRole("button", { name: "Continuar" }).click();

  await expect(page).toHaveURL(/\/onboarding\/dog/);
  await page.getByLabel("Nombre").fill(owner.dogName);
  await page.getByLabel("Raza", { exact: true }).fill("Golden Retriever");
  await page.getByLabel("Raza", { exact: true }).press("Enter");
  await page.getByText(owner.sex, { exact: true }).click();
  await page.getByLabel("Fecha de nacimiento").fill("2023-01-15");
  await page.getByRole("button", { name: "Continuar" }).click();

  await expect(page).toHaveURL(/\/onboarding\/photos/);
  await page.locator('input[type="file"][multiple]').setInputFiles([
    { name: "foto-1.jpg", mimeType: "image/jpeg", buffer: tinyJpeg },
    { name: "foto-2.jpg", mimeType: "image/jpeg", buffer: tinyJpeg },
  ]);
  await expect(page.getByRole("button", { name: "Continuar" })).toBeEnabled();
  await page.getByRole("button", { name: "Continuar" }).click();

  await expect(page).toHaveURL(/\/onboarding\/verification/);
  await page.getByRole("button", { name: "Ahora no" }).click();
  await expect(page).toHaveURL(/\/discover/);
}

test("two owners register, like each other, match and chat", async ({ browser }) => {
  const luna: Owner = { email: requiredEnv("E2E_USER_A_EMAIL"), dogName: "Luna", sex: "Hembra" };
  const max: Owner = { email: requiredEnv("E2E_USER_B_EMAIL"), dogName: "Max", sex: "Macho" };

  const lunaPage = await signedInPage(browser, luna.email);
  await completeOnboarding(lunaPage, luna);
  const maxPage = await signedInPage(browser, max.email);
  await completeOnboarding(maxPage, max);

  await lunaPage.reload();
  await expect(lunaPage.getByRole("heading", { name: /Max/ })).toBeVisible();
  await lunaPage.getByRole("button", { name: "Me gusta" }).click();

  await maxPage.reload();
  await expect(maxPage.getByRole("heading", { name: /Luna/ })).toBeVisible();
  await maxPage.getByRole("button", { name: "Me gusta" }).click();
  await maxPage.getByRole("link", { name: "Ir al chat" }).click();
  await expect(maxPage).toHaveURL(/\/matches\/.+/);

  await maxPage.getByRole("textbox", { name: "Mensaje" }).fill("Hola, ¿cómo está Luna?");
  await maxPage.getByRole("button", { name: "Enviar mensaje" }).click();
  await expect(maxPage.getByRole("textbox", { name: "Mensaje" })).toHaveValue("");
  await expect(maxPage.getByRole("region", { name: "Mensajes" }).getByText("Hola, ¿cómo está Luna?")).toBeVisible();

  await lunaPage.goto("/matches");
  await lunaPage.getByRole("link", { name: /Max/ }).first().click();
  await expect(lunaPage).toHaveURL(/\/matches\/.+/);
  await expect(lunaPage.getByRole("region", { name: "Mensajes" }).getByText("Hola, ¿cómo está Luna?")).toBeVisible();
});
