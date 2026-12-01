import { expect, test, type Page } from "@playwright/test";

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    // The checkout endpoint answers 503 until Shopify is connected; that's expected.
    if (m.type() === "error" && !m.text().includes("503")) errors.push(m.text());
  });
  return errors;
}

async function scrollJourneyTo(page: Page, progress: number) {
  await page.evaluate((p) => {
    const el = document.querySelector<HTMLElement>(".journey")!;
    window.scrollTo(0, (el.offsetHeight - window.innerHeight) * p);
  }, progress);
  await page.waitForTimeout(1200); // let the eased camera settle
}

test("landing journey flies from the globe to the bottle", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /The world is full of stories/ })).toBeVisible();
  await expect(page.locator(".journey__canvas")).toBeVisible();

  await scrollJourneyTo(page, 0.7);
  await expect(page.getByRole("heading", { name: /Drop 001 — Bahrain/i })).toBeVisible();
  await expect(page.locator(".journey__hud")).toContainText("26.07° N");

  await scrollJourneyTo(page, 0.97);
  const cta = page.getByRole("link", { name: "Explore Drop 001" });
  await expect(cta).toBeVisible();
  await cta.click();
  await expect(page).toHaveURL(/\/drops\/bahrain$/);
  expect(errors).toEqual([]);
});

test("the bottle carries over into the product page", async ({ page }) => {
  await page.goto("/");
  await scrollJourneyTo(page, 0.99);
  // Record which elements take part in the page transition.
  await page.evaluate(() => {
    const w = window as unknown as { __vt: string[] };
    w.__vt = [];
    const start = document.startViewTransition.bind(document);
    document.startViewTransition = ((...args: Parameters<typeof start>) => {
      const vt = start(...args);
      vt.ready.then(() => (w.__vt = document.getAnimations().map((a) => String((a.effect as KeyframeEffect).pseudoElement))));
      return vt;
    }) as typeof document.startViewTransition;
  });
  await page.locator(".reveal__bottle").click();
  await expect(page).toHaveURL(/\/drops\/bahrain$/);
  await expect.poll(() => page.evaluate(() => (window as unknown as { __vt: string[] }).__vt.join(" "))).toContain("view-transition-group(bottle-bahrain)");
});

test("with reduced motion, story lines fade without sliding", async ({ browser }) => {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  await page.goto("/");
  await scrollJourneyTo(page, 0.7);
  await expect(page.getByRole("heading", { name: /Drop 001 — Bahrain/i })).toBeVisible();
  const translates = await page.locator(".scene--destination [data-part]").evaluateAll((els) => els.map((e) => (e as HTMLElement).style.translate));
  expect(translates.every((t) => t === "0px" || t === "0px 0px" || t === "")).toBe(true);
  await page.close();
});

test("add to bag, change quantity, remove", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/drops/bahrain");
  await expect(page.getByRole("heading", { level: 1, name: "Two Seas" })).toBeVisible();

  await page.getByRole("button", { name: "Increase quantity" }).click();
  await page.getByRole("button", { name: "Add to bag" }).click();
  await expect(page.getByText("Added to your bag.")).toBeVisible();
  await expect(page.getByRole("link", { name: /Bag, 2 items/ })).toBeVisible();

  await page.getByRole("link", { name: "View bag" }).click();
  await expect(page).toHaveURL(/\/cart$/);
  await expect(page.locator(".line")).toHaveCount(1);
  await expect(page.locator(".summary__total")).toContainText("BHD 76.000");

  await page.getByRole("button", { name: "Decrease quantity" }).click();
  await expect(page.locator(".summary__total")).toContainText("BHD 38.000");

  // Without Shopify credentials the handoff says so instead of failing silently.
  await page.getByRole("button", { name: "Proceed to checkout" }).click();
  await expect(page.locator(".summary").getByRole("alert")).toContainText("Checkout isn't connected yet.");

  await page.getByRole("button", { name: "Remove" }).click();
  await expect(page.getByRole("heading", { name: "Your bag is empty." })).toBeVisible();
  expect(errors).toEqual([]);
});

test("a removed line can be undone", async ({ page }) => {
  await page.goto("/drops/bahrain");
  await page.getByRole("button", { name: "Add to bag" }).click();
  await page.goto("/cart");
  await page.getByRole("button", { name: "Remove" }).click();
  await expect(page.getByRole("heading", { name: "Your bag is empty." })).toBeVisible();
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(page.locator(".line")).toHaveCount(1);
});

test("the chapter tracker jumps straight to the bottle", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Two Seas" }).click();
  await expect(page.getByRole("link", { name: "Explore Drop 001" })).toBeVisible({ timeout: 8000 });
  await expect(page.getByRole("button", { name: "Two Seas" })).toHaveAttribute("aria-current", "step");
});

test("bag survives a reload", async ({ page }) => {
  await page.goto("/drops/bahrain");
  await page.getByRole("button", { name: "Add to bag" }).click();
  await page.reload();
  await expect(page.getByRole("link", { name: /Bag, 1 item/ })).toBeVisible();
});

const pages = [
  ["/the-journey", /We bottle places/],
  ["/the-experience", /Win the journey/],
  ["/atlas", /Every destination/],
  ["/faq", /The essentials/],
  ["/contact", /Get in touch/],
  ["/track-order", /Where is my order/],
  ["/legal/terms", /Terms and conditions/],
  ["/legal/competition-rules", /Competition rules/],
] as const;

for (const [path, heading] of pages) {
  test(`page ${path} loads cleanly`, async ({ page }) => {
    const errors = trackErrors(page);
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow, "no sideways scrolling").toBe(false);
    expect(errors).toEqual([]);
  });
}

test("unknown pages show the off-the-map page", async ({ page }) => {
  const res = await page.goto("/drops/atlantis");
  expect(res?.status()).toBe(404);
  await expect(page.getByText("This page isn’t on our atlas.")).toBeVisible();
});
