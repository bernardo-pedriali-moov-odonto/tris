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
  await expect(page.locator("#hero").getByRole("heading", { level: 1 })).toContainText("Comece 2027 com a autoestima renovada.");
  await expect(page.locator("#hero")).not.toContainText(/100% você|100% com você/);
  await expect(page.locator("#hero")).toContainText("procedimentos odontológicos e harmonização facial");
  await expect(page.locator("#specialist")).toContainText(
    "Aqui nada começa pelo procedimento. Eu olho seu rosto como um todo, escuto o que você quer e te mostro o que realmente é indicado. Muitas vezes a melhor indicação é fazer menos.",
  );
  await expect(page.locator("#specialist")).toContainText("Academia, viajar mais, cuidar de mim.");
  await expect(page.getByText("Em dezembro você pensa no presente de todo mundo.", { exact: false })).toBeVisible();
  await expect(page.locator("#results")).toHaveCSS("background-color", "rgb(234, 218, 196)");
  await expect(page.locator("#hero").getByRole("link", { name: "Garantir minha avaliação de final de ano" }))
    .toHaveAttribute("href", /^https:\/\/wa\.me\/5544988468852\?text=/);
  await expect(page.locator("#contact")).toContainText("R. Pioneiro Exaltino Pereira Boa Sorte, 1328 - Jardim Sao Clemente, Maringá - PR, 87062-005");
  await expect(page.locator("#contact").getByRole("link", { name: "(44) 98846-8852", exact: true }))
    .toHaveAttribute("href", "tel:+5544988468852");
  await expect(page.locator("#contact")).toContainText("Segunda a sexta: 9h às 12h e 13h30 às 18h");
  await expect(page.locator("#contact")).toContainText("Sábado: 9h às 12h");
  await expect(page.locator("#specialist")).toContainText("CRO 34109");
  await expect(page.locator("footer")).not.toContainText("Responsável técnico");
  await expect(page.locator("#contact").getByRole("link", { name: "Conversar no WhatsApp", exact: true }))
    .toHaveAttribute("href", /^https:\/\/wa\.me\/5544988468852\?text=/);
  await expect(page.getByRole("link", { name: "Converse com a TRIS pelo WhatsApp" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);

  if (testInfo.project.name === "touch-chromium") {
    const image = page.locator("#hero img:visible");
    await expect(image).toHaveAttribute("src", "/images/dr-gabriel-atendimento.jpg");
    await expect(image).toHaveCount(1);
  }
});

test("updated header, treatment cards and minimal footer remain responsive", async ({ page, isMobile }) => {
  const nav = page.getByRole("navigation", { name: "Navegação principal" });
  const hero = page.locator("#hero");
  const protocols = page.locator("#protocols");
  await expect(hero).not.toContainText("Harmonização orofacial");
  await expect(protocols.getByRole("tab")).toHaveCount(0);
  await expect(protocols.getByRole("tabpanel")).toHaveCount(0);
  await expect(protocols.getByRole("button", { expanded: false })).toHaveCount(0);
  for (const title of ["Contorno & expressão natural", "Sustentação & colágeno", "Pele luminosa", "Complemento do sorriso"]) {
    await expect(protocols.getByRole("heading", { name: title, exact: true })).toBeVisible();
  }
  const protocolCards = protocols.getByRole("heading").filter({ hasText: /Contorno|Sustentação|Pele luminosa|Complemento/ }).locator("..");
  await expect(protocolCards).toHaveCount(4);
  for (const card of await protocolCards.all()) {
    const icon = card.locator("svg").first();
    await expect(icon).toBeVisible();
    await expect(icon).toHaveAttribute("stroke-width", "1.5");
    await expect(icon).toHaveCSS("color", "rgb(197, 161, 111)");
  }
  const scheduleCtas = protocols.getByRole("link", { name: "Agendar avaliação", exact: true });
  await expect(scheduleCtas).toHaveCount(4);
  for (const cta of await scheduleCtas.all()) {
    await expect(cta).toHaveAttribute("href", /^https:\/\/wa\.me\/5544988468852\?text=/);
  }
  await expect(protocols).not.toContainText("Consultar indicação");
  await expect(protocols.getByText("Toxina botulínica", { exact: true })).toBeVisible();
  await expect(protocols.getByText("Fios APTOS", { exact: true })).toBeVisible();
  const footer = page.locator("footer");
  await expect(footer.getByText("Explore", { exact: true })).toHaveCount(0);
  await expect(footer.getByText("Acompanhe", { exact: true })).toHaveCount(0);
  await expect(footer.getByRole("link", { name: "Protocolos", exact: true })).toHaveCount(0);
  await expect(nav).toHaveCSS("background-color", "rgb(53, 32, 21)");
  if (isMobile) {
    await expect(page.locator(".campaign-topbar")).toContainText("Condição especial de Natal");
    await expect(page.locator(".campaign-topbar")).toHaveCSS("background-color", "rgb(197, 161, 111)");
    await expect(hero.locator("h1")).toHaveCSS("text-align", "center");
    await page.getByRole("button", { name: "Abrir menu", exact: true }).click();
    await expect(nav.getByRole("link", { name: /^Início/ })).toBeVisible();
    await expect(nav.getByRole("link", { name: /^Campanha/ })).toHaveCount(0);
    await page.getByRole("button", { name: "Fechar menu", exact: true }).click();
    await page.evaluate(() => window.scrollTo(0, 600));
    await expect.poll(() => nav.evaluate((element) => element.getBoundingClientRect().bottom)).toBeLessThan(0);
    await page.setViewportSize({ width: 320, height: 740 });
    await page.evaluate(() => window.scrollTo(0, 0));
    const topbar = page.locator(".campaign-topbar");
    expect(await topbar.evaluate((element) => element.scrollWidth <= element.clientWidth && element.scrollHeight <= element.clientHeight + 1)).toBe(true);
    for (const button of await hero.locator(".shimmer-button").all()) {
      await expect(button).toHaveCSS("text-align", "center");
      expect(await button.evaluate((element) => parseFloat(getComputedStyle(element).fontSize))).toBeGreaterThanOrEqual(12);
    }
    const galleryPhotos = page.locator("#experience .light-border-frame");
    await galleryPhotos.first().scrollIntoViewIfNeeded();
    const first = await galleryPhotos.nth(0).boundingBox();
    const second = await galleryPhotos.nth(1).boundingBox();
    expect(first).not.toBeNull();
    expect(second).not.toBeNull();
    expect(Math.abs(first!.y - second!.y)).toBeLessThan(2);
    expect(first!.width).toBeLessThan(160);
    expect(first!.height).toBeLessThan(300);
  } else {
    await expect(page.locator(".campaign-topbar")).toHaveCSS("background-color", "rgb(71, 44, 30)");
    await expect(nav.getByRole("link", { name: "Início", exact: true })).toBeVisible();
  }
  const contact = page.locator("#contact");
  await expect(contact.getByRole("link", { name: "(44) 98846-8852", exact: true })).toHaveCSS("font-size", "16px");
  for (const label of ["Endereço", "Horários"]) {
    const value = contact.getByText(label, { exact: true }).locator("..").locator("p").last();
    await expect(value).toHaveCSS("font-size", "16px");
    await expect(value).toHaveCSS("margin-top", "8px");
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
});

test("comparison, lightboxes, complete gallery photos and deadline FAQ stay usable", async ({ page }) => {
  const slider = page.getByRole("slider", { name: "Arraste para comparar as imagens antes e depois", exact: true });
  await slider.scrollIntoViewIfNeeded();
  // Measured pupil centers in the original 768×1024 reference previews.
  // Compare their displayed coordinates after uniform geometric registration.
  const eyes = await page.locator("#results img").evaluateAll((images) => {
    return images.filter((image) => /frontal-(antes|depois)\.jpg$/.test(image.getAttribute("src") ?? ""))
      .map((element) => {
        const image = element as HTMLImageElement;
        const before = image.src.endsWith("frontal-antes.jpg");
        const points = before ? [[273, 411], [491, 414]] : [[277, 403], [489, 402]];
        const style = getComputedStyle(image);
        const origin = style.transformOrigin.split(" ").map(parseFloat);
        const matrix = new DOMMatrix(style.transform);
        const parent = image.parentElement!.getBoundingClientRect();
        return {
          before,
          points: points.map(([x, y]) => {
            const point = new DOMPoint(x / 768 * image.clientWidth - origin[0], y / 1024 * image.clientHeight - origin[1]).matrixTransform(matrix);
            return { x: parent.x + origin[0] + point.x, y: parent.y + origin[1] + point.y };
          }),
        };
      });
  });
  const beforeEyes = eyes.find((image) => image.before)!.points;
  const afterEyes = eyes.find((image) => !image.before)!.points;
  for (let index = 0; index < 2; index++) {
    expect(Math.abs(beforeEyes[index].x - afterEyes[index].x)).toBeLessThan(2);
    expect(Math.abs(beforeEyes[index].y - afterEyes[index].y)).toBeLessThan(2);
  }
  await slider.focus();
  await page.keyboard.press("ArrowRight");
  await expect(slider).toHaveValue("51");
  const profileSlider = page.getByRole("slider", { name: "Arraste para comparar o resultado de perfil antes e depois", exact: true });
  await profileSlider.focus();
  await page.keyboard.press("ArrowLeft");
  await expect(profileSlider).toHaveValue("49");
  await page.getByRole("button", { name: "Ampliar fotografia de perfil" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("dialog").locator(".light-border-frame")).toHaveCount(1);
  await page.getByRole("button", { name: "Fechar", exact: true }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);

  const gallery = page.locator("#experience");
  const images = gallery.locator("img");
  await expect(images).toHaveCount(3);
  await expect(gallery).not.toContainText(/Menu Exclusivo|Cadeira de Massagem/i);
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveCSS("object-fit", "contain");
    await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
  }
  await gallery.getByRole("button", { name: /^Ampliar:/ }).first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("dialog").locator(".light-border-frame")).toHaveCount(1);
  await page.getByRole("button", { name: "Fechar fotografia" }).click();

  const faq = page.locator("#faq");
  await expect(faq.getByRole("button")).toHaveCount(0);
  const cards = faq.getByRole("article");
  await expect(cards).toHaveCount(6);
  for (const card of await cards.all()) {
    await expect(card.getByRole("heading", { level: 3 })).toBeVisible();
    await expect(card.locator("p").last()).toBeVisible();
  }
  const answer = cards.filter({ has: page.getByRole("heading", { name: /Dá pra fazer até sábado/ }) });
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
  await expect(page.locator(".light-border-frame")).toHaveCount(8);
  await expect(page.locator(".tris-continuous-beam")).toHaveCount(1);
  await expect(page.locator(".brand-arc-breathe")).toHaveCount(0);
  await expect(page.locator(".tris-beam-core")).toHaveAttribute("stroke-width", "2.9");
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

test("one continuous beam reaches the footer after content reflow and viewport resizing", async ({ page }) => {
  const beam = page.locator(".tris-continuous-beam");
  await expect(beam).toHaveCSS("pointer-events", "none");
  const dimensions = () => beam.evaluate((element) => {
    const svg = element as SVGSVGElement;
    const core = svg.querySelector<SVGPathElement>(".tris-beam-core")!;
    const root = svg.parentElement!;
    const end = core.getPointAtLength(core.getTotalLength());
    return {
      gap: Math.abs(svg.viewBox.baseVal.height - root.getBoundingClientRect().height),
      endGap: Math.abs(end.y - root.getBoundingClientRect().height),
      widthGap: Math.abs(svg.viewBox.baseVal.width - root.clientWidth),
      height: svg.viewBox.baseVal.height,
      starts: (core.getAttribute("d")!.match(/M/g) ?? []).length,
    };
  });
  await expect.poll(async () => (await dimensions()).endGap).toBeLessThan(2);
  expect((await dimensions()).starts).toBe(1);
  const original = (await dimensions()).height;
  await page.locator("#faq").evaluate((element) => { element.style.paddingBottom = "300px"; });
  await expect.poll(async () => (await dimensions()).height).toBeGreaterThan(original);
  await expect.poll(async () => (await dimensions()).gap).toBeLessThan(2);
  await page.setViewportSize({ width: 720, height: 1000 });
  await expect.poll(async () => (await dimensions()).widthGap).toBeLessThan(2);
  await expect.poll(async () => (await dimensions()).endGap).toBeLessThan(2);
});

test("official Street View is immediately interactive in the real landing page", async ({ page }) => {
  // External requests are blocked in this suite; assert production wiring and
  // immediate interaction here, while the Google panorama is checked separately.
  const panorama = page.getByTitle("Street View 360° da clínica TRIS", { exact: true });
  await expect(panorama).toHaveCount(1);
  const source = new URL((await panorama.getAttribute("src"))!);
  expect(source.origin).toBe("https://www.google.com");
  expect(source.pathname).toBe("/maps/embed");
  expect(source.searchParams.get("pb")).toContain("!1sCAoSHENJQUJJaEFRYWNjX2xGRTVVMU05U3ktSzdCc1A.");
  await panorama.scrollIntoViewIfNeeded();
  await expect(panorama).toHaveCSS("pointer-events", "auto");
  await expect(panorama).toHaveAttribute("tabindex", "0");
  await expect(page.getByRole("button", { name: /Toque para navegar no Street View|Encerrar 360°/ })).toHaveCount(0);
});

test("Mapa Rotas shows the regional Google map instead of a facade photo", async ({ page, isMobile }) => {
  await page.getByRole("tab", { name: "Mapa / Rotas", exact: true }).click();
  const panel = page.getByRole("tabpanel", { name: "Mapa / Rotas" });
  await expect(panel.locator("img")).toHaveCount(0);
  const map = page.getByTitle("Mapa da clínica TRIS", { exact: true });
  const src = new URL((await map.getAttribute("src"))!);
  expect(src.origin).toBe("https://www.google.com");
  expect(src.searchParams.get("q")).toBe("-23.4603085,-51.958341");
  expect(src.searchParams.get("output")).toBe("embed");
  if (isMobile) {
    await page.getByRole("button", { name: "Toque para navegar no mapa", exact: true }).click();
  }
  await expect(map).toHaveCSS("pointer-events", "auto");
  await expect(page.getByRole("link", { name: "Traçar rota no Google Maps", exact: true }))
    .toHaveAttribute("href", /https:\/\/www\.google\.com\/maps\/dir\//);
});

test("optimized photos load as WebP while clinical originals stay untouched", async ({ page }) => {
  const propWarnings: string[] = [];
  page.on("console", (message) => {
    if (message.text().includes("does not recognize")) propWarnings.push(message.text());
  });
  await page.reload();
  const hero = page.locator("#hero img:visible");
  await expect(hero).toHaveAttribute("fetchpriority", "high");
  await expect.poll(() => hero.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
  expect(await hero.evaluate((image: HTMLImageElement) => image.currentSrc)).toMatch(/\/optimized\/dr-gabriel-atendimento(?:-480)?\.webp$/);
  const gallery = page.locator("#experience img").first();
  await gallery.scrollIntoViewIfNeeded();
  await expect.poll(() => gallery.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
  expect(await gallery.evaluate((image: HTMLImageElement) => image.currentSrc)).toMatch(/\/optimized\/clinica-.*\.webp$/);
  for (const image of await page.locator("#results img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
    expect(await image.evaluate((element: HTMLImageElement) => element.currentSrc)).toMatch(/\.jpg$/);
  }
  expect(propWarnings).toEqual([]);
});
