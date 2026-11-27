import { expect, test } from '@playwright/test';

test('home identifies the engineer and primary navigation works', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: 'Michael Butler' })).toBeVisible();
  await expect(page.getByText('Software engineer at Wells Fargo.')).toBeVisible();
  await expect(page.getByText('Enterprise software and applied computer science')).toBeVisible();
  await page.waitForFunction(() => {
    const data = document.getElementById('structured-data')?.textContent ?? '';
    return data.includes('Michael Antonio Butler') && data.includes('https://mbutle3.github.io/') && !data.includes('telephone');
  });
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Lab' }).click();
  await expect(page).toHaveURL(/\/lab$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Engineering Lab' })).toBeVisible();
});

test('theme toggle persists light mode and can return to dark', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await expect(page.locator('html')).toHaveClass(/light/);
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/light/);
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(page.locator('html')).toHaveClass(/dark/);
});

test('command palette opens from the keyboard', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() =>
    Object.keys(document.querySelector('app-command-palette') ?? {}).some((key) =>
      key.startsWith('__ngContext__'),
    ),
  );
  await page.locator('#main').click({ position: { x: 8, y: 8 } });
  await page.keyboard.press('Control+k');
  const dialog = page.getByRole('dialog', { name: 'Search' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('combobox', { name: 'Search pages' })).toBeFocused();
  await page.keyboard.type('resume');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/resume$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Michael Butler' })).toBeVisible();
});

test('command palette arrow keys choose the highlighted page', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Search' }).click();
  const dialog = page.getByRole('dialog', { name: 'Search' });
  await expect(dialog.getByRole('combobox', { name: 'Search pages' })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole('heading', { level: 1, name: 'About' })).toBeVisible();
});

test('escape closes search and restores focus', async ({ page }) => {
  await page.goto('/');
  const search = page.getByRole('button', { name: 'Search' });
  await search.click();
  await expect(page.getByRole('dialog', { name: 'Search' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Search' })).toHaveCount(0);
  await expect(search).toBeFocused();
});

test('skip link moves focus to content', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await skip.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
});

test('about and résumé render the published professional record', async ({ page }) => {
  await page.goto('/about');
  await expect(page.getByRole('heading', { level: 2, name: 'Experience' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 3, name: 'Software Engineer', exact: true })).toBeVisible();
  await expect(page.getByText('Wells Fargo').first()).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'Education' })).toBeVisible();
  await expect(page.getByText('North Carolina Agricultural and Technical State University').first()).toBeVisible();
  await expect(page.getByText('Azure Fundamentals (AZ-900)')).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'Current exploration' })).toBeVisible();
  await expect(page.getByText('Not published')).toHaveCount(0);
  await expect(page.getByText('GPA')).toHaveCount(0);

  await page.goto('/resume');
  await expect(page.getByRole('heading', { level: 1, name: 'Michael Butler' })).toBeVisible();
  await expect(page.getByText('Michael Antonio Butler')).toBeVisible();
  await expect(page.getByText('Charlotte, North Carolina, United States')).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'Experience' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'Certifications' })).toBeVisible();
  await expect(page.getByText('Not published')).toHaveCount(0);
});

test('Constantime is the published flagship project', async ({ page }) => {
  await page.goto('/projects');
  await expect(page.getByRole('searchbox', { name: 'Search' })).toBeVisible();
  await page.getByRole('link', { name: 'Constantime' }).click();
  await expect(page).toHaveURL(/\/projects\/constantime$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Constantime' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'Overview' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Visit Constantime' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Repository' })).toHaveCount(0);
  await expect(page.getByText('Vite', { exact: true })).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole('heading', { level: 1, name: 'Constantime' })).toBeVisible();
});

test('contact lists the published profiles', async ({ page }) => {
  await page.goto('/contact');
  await expect(page.getByRole('link', { name: 'https://github.com/Mbutle3' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'View résumé' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'https://www.linkedin.com/in/mbutle3/' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Open PDF' })).toBeVisible();
});

test('home layout fits phone, tablet, and desktop widths', async ({ page }) => {
  for (const width of [360, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const overflows = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    expect(overflows).toBe(false);
    await expect(page.getByRole('list', { name: 'Profile' }).getByRole('link', { name: 'View résumé' })).toBeVisible();
    await expect(page.getByRole('list', { name: 'Profile' }).getByRole('link', { name: 'Explore my work' })).toBeVisible();
  }
});

test('résumé print layout hides the site chrome', async ({ page }) => {
  await page.goto('/resume');
  await page.emulateMedia({ media: 'print' });
  await expect(page.getByRole('heading', { level: 1, name: 'Michael Butler' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'Technical skills' })).toBeVisible();
  await expect(page.getByRole('banner')).toBeHidden();
  await expect(page.getByRole('button', { name: 'Print' })).toBeHidden();
});

test('mobile navigation reaches notes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Notes' }).click();
  await expect(page).toHaveURL(/\/notes$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Engineering notes' })).toBeVisible();
});
