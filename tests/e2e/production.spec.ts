import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { pathsFromSitemap } from '../../scripts/site-paths.mjs';

const site = JSON.parse(readFileSync('src/config/site.json', 'utf8')) as { url: string };
const paths = pathsFromSitemap(readFileSync('public/sitemap.xml', 'utf8'), site.url);

for (const path of paths) {
  test(`direct load and refresh keep ${path}`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    const heading = page.getByRole('heading', { level: 1 });
    await expect(heading).toBeVisible();
    const text = (await heading.innerText()).trim();
    expect(text).not.toBe('Page not found');
    await page.reload();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(text);
    if (path === '/') expect(new URL(page.url()).pathname).toBe('/');
    else expect(page.url()).toContain(path);
  });
}

test('an unknown path falls back to the client shell and stays on that path', async ({ page }) => {
  const response = await page.goto('/not-a-published-page');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
  await page.reload();
  await expect(page).toHaveURL(/\/not-a-published-page$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
});

test('prerendered home fits a phone and refresh keeps the résumé', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const overflows = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  );
  expect(overflows).toBe(false);
  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Résumé' }).click();
  await expect(page).toHaveURL(/\/resume$/);
  await page.reload();
  await expect(page.getByRole('heading', { level: 1, name: 'Michael Butler' })).toBeVisible();
});
