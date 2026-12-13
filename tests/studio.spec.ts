import { test, expect } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  await page.goto("./");
});
test("Штрих, очистка, отмена и экспорт PNG", async ({ page }) => {
  await page.getByText("Начать рисовать").click();
  const canvas = page.locator("canvas");
  const hasInk = () =>
    canvas.evaluate((c: HTMLCanvasElement) =>
      c
        .getContext("2d")!
        .getImageData(0, 0, c.width, c.height)
        .data.some((v) => v > 0),
    );
  await canvas.click({ position: { x: 45, y: 50 } });
  expect(await hasInk()).toBe(true);
  await page.getByLabel("Очистить").click();
  expect(await hasInk()).toBe(false);
  await page.getByLabel("Отменить").click();
  expect(await hasInk()).toBe(true);
  await page.getByText("Сохранить", { exact: true }).click();
  await page.getByLabel("Имя файла").fill("Эскиз");
  const file = page.waitForEvent("download");
  await page.getByText("Скачать PNG").click();
  expect((await file).suggestedFilename()).toBe("Эскиз.png");
});
test("Мобильное меню, тема и вопросы", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  const theme = page.getByRole("switch");
  await theme.click();
  await expect(theme).toBeChecked();
  await page.getByLabel("Меню").click();
  await page.getByRole("link", { name: "Вопросы" }).click();
  await page.locator("summary").first().click();
  await expect(page.locator("details[open]")).toHaveCount(1);
});
test("Выбор кисти с клавиатуры", async ({ page }) => {
  await page.getByRole("radio", { name: "Тушь" }).press("ArrowRight");
  await expect(page.getByRole("radio", { name: "Маркер" })).toBeChecked();
});
