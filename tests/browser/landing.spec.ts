import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    return url.hostname === "127.0.0.1" ? route.continue() : route.abort();
  });
  await page.goto("/landing.html");
});

test("seasonal copy preserves the current sections, direct contact and mobile Hero", async ({ page }, testInfo) => {
  const sections = await page.locator("main > section[id]").evaluateAll(
    (elements) => elements.map((element) => element.id),
  );
  expect(sections.slice(0, 5)).toEqual(["hero", "results", "protocols", "experience", "specialist"]);
  await expect(page.getByText("Um novo jeito de começar", { exact: true })).toHaveCount(0);
  await expect(page.locator("form")).toHaveCount(0);
  await expect(page.locator("#hero")).toContainText(/Edição especial/i);
  await expect(page.locator("#specialist")).toContainText(
    "Aqui nada começa pelo procedimento. Eu olho o seu rosto como um todo",
  );
  await expect(page.locator("#specialist")).toContainText("Academia, viajar mais, cuidar de mim.");
  await expect(page.getByText("Em dezembro você pensa no presente de todo mundo.", { exact: false })).toBeVisible();
  await expect(page.locator("#results")).toHaveCSS("background-color", "rgb(243, 236, 226)");
  await expect(page.locator("#hero").getByRole("link", { name: "Garantir minha avaliação de final de ano" }))
    .toHaveAttribute("href", "#contact");
  await expect(page.getByRole("link", { name: "Converse com a TRIS pelo WhatsApp" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);

  if (testInfo.project.name === "touch-chromium") {
    const image = page.locator("#hero img:visible");
    await expect(image).toHaveAttribute("src", "/images/dr-gabriel-atendimento.jpg");
    await expect(image).toHaveCount(1);
  }
});

test("comparison, lightboxes, complete gallery photos and deadline FAQ stay usable", async ({ page }) => {
  const slider = page.getByRole("slider", { name: "Arraste para comparar as imagens antes e depois" });
  await slider.scrollIntoViewIfNeeded();
  await slider.focus();
  await page.keyboard.press("ArrowRight");
  await expect(slider).toHaveValue("51");
  await page.getByRole("button", { name: "Ampliar comparação em ângulo de 45 graus" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("dialog").locator(".light-border-frame")).toHaveCount(1);
  await page.getByRole("button", { name: "Fechar", exact: true }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);

  const gallery = page.locator("#experience");
  const images = gallery.locator("img");
  await expect(images).toHaveCount(5);
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveCSS("object-fit", "contain");
    await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
  }
  await gallery.getByRole("button", { name: /^Ampliar:/ }).first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("dialog").locator(".light-border-frame")).toHaveCount(1);
  await page.getByRole("button", { name: "Fechar fotografia" }).click();

  const timing = page.getByRole("button", { name: /Dá pra fazer até sábado/ });
  await timing.click();
  await expect(timing).toHaveAttribute("aria-expanded", "true");
  const answer = page.locator(`[id="${await timing.getAttribute("aria-controls")}"]`);
  await expect(answer).toContainText("19 de dezembro");
  await expect(answer).toContainText(/recuperação/);
});

test("decorative effects respect reduced motion", async ({ page }) => {
  const longAnimations = await page.locator("main").evaluate((main) => {
    const results: string[] = [];
    for (const element of Array.from(main.querySelectorAll("*"))) {
      for (const pseudo of [null, "::before", "::after"]) {
        const style = getComputedStyle(element, pseudo);
        if (style.animationName !== "none" && style.animationDuration.split(",").some((duration) => {
          const value = parseFloat(duration);
          return duration.trim().endsWith("ms") ? value > 100 : value > 0.1;
        })) results.push(`${element.tagName}${pseudo ?? ""}: ${style.animationName}`);
      }
    }
    return results;
  });
  expect(longAnimations).toEqual([]);
});

test("light moves along the border without rotating it over the photographs", async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator(".light-border-frame")).toHaveCount(10);
  await expect(page.locator(".brand-arc-breathe")).toHaveCount(4);
  for (const section of ["hero", "results"]) {
    const positions = await page.locator(`#${section} .arc-glint`).evaluate((element) => {
      const animation = element.getAnimations().find(
        (item) => item instanceof CSSAnimation && item.animationName === "arc-glint-forward",
      );
      if (!animation) throw new Error("O arco deve avançar da esquerda para a direita.");
      animation.pause();
      animation.currentTime = 800;
      const start = element.getBoundingClientRect().x;
      animation.currentTime = 6400;
      const end = element.getBoundingClientRect().x;
      animation.play();
      return { start, end };
    });
    expect(positions.end).toBeGreaterThan(positions.start);
  }
  const frame = page.locator("#results .light-border-frame").first();
  await frame.scrollIntoViewIfNeeded();
  const border = () => frame.evaluate((element) => {
    const style = getComputedStyle(element, "::before");
    return {
      angle: style.getPropertyValue("--beam-angle"),
      transform: style.transform,
      pointerEvents: style.pointerEvents,
      mask: style.maskComposite,
    };
  });
  const initial = await border();
  expect(initial.transform).toBe("none");
  expect(initial.pointerEvents).toBe("none");
  expect(initial.mask).toContain("exclude");
  await expect.poll(async () => (await border()).angle).not.toBe(initial.angle);
  if (!isMobile) {
    const primary = page.locator("#hero .shimmer-loop");
    await primary.hover();
    expect(await primary.evaluate((element) => getComputedStyle(element, "::after").animationName))
      .toBe("light-sweep-hover");
  }
});
