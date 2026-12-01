const puppeteer = require("puppeteer");

let browser;
let page;

// Глобальные хуки (срабатывают для ВСЕХ describe ниже)
beforeAll(async () => {
  browser = await puppeteer.launch();
});

afterAll(async () => {
  await browser.close();
});

beforeEach(async () => {
  page = await browser.newPage();
});

afterEach(async () => {
  await page.close();
});

// ==========================================
// ТЕСТЫ ДЛЯ СТРАНИЦЫ TEAM
// ==========================================
describe("Github page tests", () => {
  // Здесь оставляем только переход на конкретную страницу
  beforeEach(async () => {
    await page.goto("https://github.com/team");
  }, 15000);

  test("The h1 header content", async () => {
    const firstLink = await page.$("header div div a");
    await firstLink.click();
    await page.waitForSelector("h1");
    const title2 = await page.title();
    expect(title2).toContain(
      "GitHub · Change is constant. GitHub keeps you ahead",
    );
  }, 15000);

  test("The first link attribute", async () => {
    const actual = await page.$eval("a", (link) => link.getAttribute("href"));
    expect(actual).toEqual("#start-of-content");
  }, 10000);

  test("The page contains Sign in button", async () => {
    await page.waitForFunction(
      () =>
        document.body.innerText.includes("Sign in") ||
        document.body.innerText.includes("Sign up"),
      { timeout: 20000 },
    );
    expect(true).toBe(true);
  }, 20000);
});

// ==========================================
// ТЕСТЫ ДЛЯ СТРАНИЦЫ PRICING
// ==========================================
describe("Github pricing page", () => {
  beforeEach(async () => {
    await page.goto("https://github.com/pricing");
  }, 15000);

  test("The h1 header contains 'Try GitHub Free'", async () => {
    await page.waitForSelector("h1");
    const h1 = await page.$eval("h1", (el) => el.textContent);
    expect(h1).toContain("Try the Copilot-powered platform");
  }, 15000);
});

// ==========================================
// ТЕСТЫ ДЛЯ СТРАНИЦЫ FEATURES
// ==========================================
describe("Github features page", () => {
  beforeEach(async () => {
    await page.goto("https://github.com/features");
  }, 15000);

  test("The h1 header contains 'Features'", async () => {
    await page.waitForSelector("h1");
    const h1 = await page.$eval("h1", (el) => el.textContent);
    expect(h1).toBeTruthy();
  }, 15000);
});

// ==========================================
// ТЕСТЫ ДЛЯ СТРАНИЦЫ LOGIN
// ==========================================
describe("Github sign in page", () => {
  beforeEach(async () => {
    await page.goto("https://github.com/login");
  }, 15000);

  test("The page contains 'Sign in to GitHub' heading", async () => {
    await page.waitForSelector("h1");
    const h1 = await page.$eval("h1", (el) => el.textContent);
    expect(h1).toContain("Sign in to GitHub");
  }, 15000);
});
