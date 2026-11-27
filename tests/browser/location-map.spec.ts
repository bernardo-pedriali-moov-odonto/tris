import { expect, test, type Page } from "@playwright/test";

const views = [
  {
    key: "street",
    tab: "Street View 360°",
    title: "Street View 360° da clínica TRIS",
    activate: "Toque para navegar no Street View 360°",
    close: "Encerrar 360°",
    link: "Abrir no Google Maps",
    href: "https://maps.app.goo.gl/kG6uJMbMzxTd4DCc8",
    fallback: "Explore a clínica em 360° pelo Google Maps.",
  },
  {
    key: "map",
    tab: "Mapa / Rotas",
    title: "Mapa da clínica TRIS",
    activate: "Toque para navegar no mapa",
    close: "Encerrar navegação",
    link: "Traçar rota no Google Maps",
    href: "https://www.google.com/maps/dir/?api=1&destination=-23.4603085%2C-51.958341",
    fallback: "Veja a localização e planeje sua chegada à TRIS.",
  },
] as const;

test.beforeEach(async ({ page }) => {
  // Keep fonts and any accidental Google request out of these local tests.
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    return url.hostname === "127.0.0.1" ? route.continue() : route.abort();
  });
});

async function expectLink(page: Page, view: typeof views[number]) {
  const link = page.getByRole("link", { name: view.link, exact: true });
  await expect(link).toHaveAttribute("href", view.href);
  await expect(link).toHaveAttribute("target", "_blank");
  await expect(link).toHaveAttribute("rel", /(?:^|\s)noreferrer(?:\s|$)/);
}

async function expectProtected(page: Page, view: typeof views[number]) {
  const frame = page.getByTitle(view.title, { exact: true });
  await expect(page.getByRole("button", { name: view.activate, exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: view.close, exact: true })).toHaveCount(0);
  await expect(frame).toHaveCSS("pointer-events", "none");
  await expect(frame).toHaveAttribute("tabindex", "-1");
}

// Send real touch input through Chromium, not synthetic DOM touch events.
async function swipeOverMap(page: Page) {
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  const box = await page.getByRole("tabpanel").boundingBox();
  if (!box) throw new Error("Painel do mapa não foi renderizado");
  const session = await page.context().newCDPSession(page);
  try {
    const x = box.x + box.width / 2;
    const y = box.y + box.height - 24;
    await session.send("Input.dispatchTouchEvent", {
      type: "touchStart", touchPoints: [{ x, y }],
    });
    for (let step = 1; step <= 8; step++) {
      await session.send("Input.dispatchTouchEvent", {
        type: "touchMove", touchPoints: [{ x, y: y - step * 22 }],
      });
    }
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(50);
    // Locator.tap waits for the element's layout, not the viewport's inertial
    // scrolling. Wait for the gesture to settle before the next activation tap.
    await page.evaluate(() => new Promise<void>((resolve) => {
      let previous = window.scrollY;
      let stableFrames = 0;
      function checkScroll() {
        const current = window.scrollY;
        stableFrames = current === previous ? stableFrames + 1 : 0;
        previous = current;
        if (stableFrames >= 12) resolve();
        else requestAnimationFrame(checkScroll);
      }
      requestAnimationFrame(checkScroll);
    }));
  } finally {
    await session.detach();
  }
}

test("abas e fachada funcionam com as duas incorporações vazias", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("tablist", { name: "Visualizar a localização da TRIS" })).toBeVisible();
  for (const view of views) {
    await page.getByRole("tab", { name: view.tab, exact: true }).click();
    await expect(page.getByRole("tab", { name: view.tab, exact: true })).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).toHaveAttribute("aria-labelledby", `location-tab-${view.key}`);
    await expect(page.getByRole("tabpanel")).toContainText(view.fallback);
    const facade = page.getByRole("img", { name: "Fachada da TRIS Odontologia e Harmonização" });
    await expect(facade).toBeVisible();
    await expect(facade).toHaveAttribute("src", "/images/clinica-fachada.jpg");
    await expect.poll(() => facade.evaluate((img) => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await expect(page.locator("iframe")).toHaveCount(0);
    await expect(page.getByRole("button", { name: /Toque para navegar|Encerrar/ })).toHaveCount(0);
    await expectLink(page, view);
  }
});

test("trocar as abas carrega o iframe local correto e mantém os links externos", async ({ page, isMobile }) => {
  await page.goto("/?embeds=both");
  await expect(page.getByRole("tab", { name: views[0].tab, exact: true })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByTitle(views[0].title, { exact: true })).toHaveCSS("pointer-events", "auto");
  for (const view of [views[0], views[1], views[0]]) {
    await page.getByRole("tab", { name: view.tab, exact: true }).click();
    await expect(page.getByRole("tab", { name: view.tab, exact: true })).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tab", { name: view.tab, exact: true })).toHaveAttribute("aria-controls", "location-map-panel");
    await expect(page.getByRole("tabpanel")).toHaveAttribute("aria-labelledby", `location-tab-${view.key}`);
    await expect(page.locator("iframe")).toHaveCount(1);
    await expect(page.getByTitle(view.title, { exact: true })).toHaveAttribute("src", `/map-frame.html?view=${view.key}`);
    await expect(page.frameLocator("iframe").getByRole("button")).toHaveText("Interações: 0");
    await expectLink(page, view);
  }
});

for (const view of views.filter((view) => view.key === "map")) {
  test(`${view.tab}: toque ativa, permite interagir e encerra a navegação`, async ({ page, isMobile }) => {
    test.skip(!isMobile, "O bloqueio por toque é validado no projeto mobile.");
    await page.goto("/?embeds=both");
    await page.getByRole("tab", { name: view.tab, exact: true }).tap();
    await expectProtected(page, view);
    await swipeOverMap(page);
    await page.getByRole("button", { name: view.activate, exact: true }).tap();
    const frame = page.getByTitle(view.title, { exact: true });
    await expect(frame).toHaveCSS("pointer-events", "auto");
    await expect(frame).toHaveAttribute("tabindex", "0");
    await expect(page.getByRole("button", { name: view.activate, exact: true })).toHaveCount(0);
    const inside = page.frameLocator("iframe").getByRole("button");
    await inside.tap();
    await expect(inside).toHaveText("Interações: 1");
    await page.getByRole("button", { name: view.close, exact: true }).tap();
    await expectProtected(page, view);
    await swipeOverMap(page);
    await expect(inside).toHaveText("Interações: 1");
    // Closing is reversible without switching tabs or reloading the frame.
    await page.getByRole("button", { name: view.activate, exact: true }).tap();
    await inside.tap();
    await expect(inside).toHaveText("Interações: 2");
  });
}

test("Street View aceita toque direto e o mapa mantém sua proteção ao trocar abas", async ({ page, isMobile }) => {
  test.skip(!isMobile, "O bloqueio por toque é validado no projeto mobile.");
  await page.goto("/?embeds=both");
  for (const view of [views[0], views[1], views[0], views[1]]) {
    await page.getByRole("tab", { name: view.tab, exact: true }).tap();
    if (view.key === "street") {
      await expect(page.getByRole("button", { name: /Toque para navegar|Encerrar/ })).toHaveCount(0);
      await expect(page.getByTitle(view.title, { exact: true })).toHaveCSS("pointer-events", "auto");
      await expect(page.getByTitle(view.title, { exact: true })).toHaveAttribute("tabindex", "0");
      const inside = page.frameLocator("iframe").getByRole("button");
      await inside.tap();
      await expect(inside).toHaveText("Interações: 1");
      continue;
    }
    await expectProtected(page, view);
    await swipeOverMap(page);
    await page.getByRole("button", { name: view.activate, exact: true }).tap();
    await expect(page.getByRole("button", { name: view.close, exact: true })).toBeVisible();
    await expect(page.getByTitle(view.title, { exact: true })).toHaveCSS("pointer-events", "auto");
  }
});

for (const configured of views) {
  test(`incorporação só de ${configured.tab} não esconde o fallback da outra aba`, async ({ page, isMobile }) => {
    await page.goto(`/?embeds=${configured.key}`);
    await page.getByRole("tab", { name: configured.tab, exact: true }).click();
    await expect(page.getByTitle(configured.title, { exact: true })).toBeVisible();
    if (isMobile && configured.key === "map") {
      await page.getByRole("button", { name: configured.activate, exact: true }).tap();
    }
    const empty = views.find((view) => view.key !== configured.key)!;
    await page.getByRole("tab", { name: empty.tab, exact: true }).click();
    await expect(page.locator("iframe")).toHaveCount(0);
    await expect(page.getByRole("tabpanel")).toContainText(empty.fallback);
    await expectLink(page, empty);
    await page.getByRole("tab", { name: configured.tab, exact: true }).click();
    if (isMobile && configured.key === "map") await expectProtected(page, configured);
    if (configured.key === "street") {
      await expect(page.getByTitle(configured.title, { exact: true })).toHaveCSS("pointer-events", "auto");
      await expect(page.getByRole("button", { name: configured.activate, exact: true })).toHaveCount(0);
    }
    await expectLink(page, configured);
  });
}

test("desktop permite navegar nos dois iframes sem exigir ativação por toque", async ({ page, isMobile }) => {
  test.skip(isMobile, "A navegação sem proteção é específica do desktop.");
  await page.goto("/?embeds=both");
  for (const view of views) {
    await page.getByRole("tab", { name: view.tab, exact: true }).click();
    await expect(page.getByRole("button", { name: /Toque para navegar|Encerrar/ })).toHaveCount(0);
    await expect(page.getByTitle(view.title, { exact: true })).toHaveCSS("pointer-events", "auto");
    await expect(page.getByTitle(view.title, { exact: true })).toHaveAttribute("tabindex", "0");
    const inside = page.frameLocator("iframe").getByRole("button");
    await inside.click();
    await expect(inside).toHaveText("Interações: 1");
  }
});
