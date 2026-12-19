import { test, expect } from '@playwright/test';

test.describe('PDF Online Navigation and Basic UI Tests', () => {
  test('should load the home page (Merge PDF) by default', async ({ page }) => {
    await page.goto('');
    await expect(page).toHaveTitle(/PDF Online/i);
    
    // Check if the Merge PDF page header/component is visible
    const mergeHeader = page.getByRole('heading', { name: /Merge PDFs, Images & Text/i });
    await expect(mergeHeader).toBeVisible();
  });

  test('should navigate to Image to PDF page via navbar', async ({ page }) => {
    await page.goto('');
    const navLink = page.getByRole('link', { name: /Image to PDF/i });
    await navLink.click();
    
    await expect(page).toHaveURL(/.*\/image-to-pdf/);
    
    const header = page.getByRole('heading', { name: /Images to PDF/i });
    await expect(header).toBeVisible();
    await expect(page.getByRole('button', { name: 'Original', exact: true })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByRole('button', { name: 'Compress', exact: true })).toHaveAttribute('aria-pressed', 'false');
  });

  test('should navigate to Compress PDF page via navbar', async ({ page }) => {
    await page.goto('');
    const navLink = page.getByRole('link', { name: /Compress PDF/i });
    await navLink.click();
    
    await expect(page).toHaveURL(/.*\/compress/);
    
    const header = page.getByRole('heading', { name: /Compress PDF/i });
    await expect(header).toBeVisible();
  });

  test('should load protect/encrypt page directly', async ({ page }) => {
    await page.goto('encrypt');
    await expect(page).toHaveURL(/.*\/encrypt/);
    
    const header = page.getByRole('heading', { name: /Password Protect PDF Files/i });
    await expect(header).toBeVisible();
  });

  test('should load unlock page directly', async ({ page }) => {
    await page.goto('unlock-pdf');
    await expect(page).toHaveURL(/.*\/unlock-pdf/);
    
    const header = page.getByRole('heading', { name: /Unlock PDF Files/i });
    await expect(header).toBeVisible();
  });

  test('should load split page directly', async ({ page }) => {
    await page.goto('split-pdf');
    await expect(page).toHaveURL(/.*\/split-pdf/);
    
    const header = page.getByRole('heading', { name: /Split PDF/i });
    await expect(header).toBeVisible();
  });

  test('should load about page directly', async ({ page }) => {
    await page.goto('about');
    await expect(page).toHaveURL(/.*\/about/);
    
    const header = page.getByRole('heading', { name: /About PDF Online/i });
    await expect(header).toBeVisible();
  });

  test('should load how it works page directly', async ({ page }) => {
    await page.goto('how-it-works');
    await expect(page).toHaveURL(/.*\/how-it-works/);
    
    const header = page.getByRole('heading', { name: /How It Works/i });
    await expect(header).toBeVisible();
  });

  test('should load organize page directly', async ({ page }) => {
    await page.goto('organize');
    await expect(page).toHaveURL(/.*\/organize/);
    
    const header = page.getByRole('heading', { name: /Organize & Rotate PDF/i });
    await expect(header).toBeVisible();
  });

  test('should load pdf to image page directly', async ({ page }) => {
    await page.goto('pdf-to-image');
    await expect(page).toHaveURL(/.*\/pdf-to-image/);
    
    const header = page.getByRole('heading', { name: /PDF to Image/i });
    await expect(header).toBeVisible();
  });

  test('converts an image to one PDF at original quality', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('image-to-pdf');
    await page.getByRole('button', { name: /Drop image files here/i }).locator('input[type="file"]').setInputFiles('tests/fixtures/tiny.jpg');
    await expect(page.getByRole('img', { name: 'Preview of tiny.jpg' })).toBeVisible();
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Convert 1 Image to PDF' }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/^images_to_pdf_.*\.pdf$/);
    expect(errors).toEqual([]);
  });

  test('compress option also downloads one PDF', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('image-to-pdf');
    await page.getByRole('button', { name: /Drop image files here/i }).locator('input[type="file"]').setInputFiles('tests/fixtures/tiny.jpg');
    await expect(page.getByRole('img', { name: 'Preview of tiny.jpg' })).toBeVisible();
    await page.getByRole('button', { name: 'Compress', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Compress', exact: true })).toHaveAttribute('aria-pressed', 'true');
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Convert 1 Image to PDF' }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/^images_to_pdf_.*\.pdf$/);
    expect(errors).toEqual([]);
  });

  test('sidebar lists every tool and can hide and show', async ({ page }) => {
    await page.goto('');
    const sidebar = page.getByRole('navigation', { name: 'Primary' });
    await expect(sidebar.getByRole('link', { name: 'Merge PDF' })).toHaveAttribute('aria-current', 'page');
    await expect(sidebar.getByRole('link', { name: 'Split PDF' })).toBeVisible();
    await expect(sidebar.getByRole('link', { name: 'Organize PDF' })).toBeVisible();
    await expect(sidebar.getByRole('link', { name: 'PDF to Image' })).toBeVisible();
    await expect(sidebar.getByRole('link', { name: 'About' })).toBeVisible();
    await expect(sidebar.getByRole('link', { name: 'How It Works' })).toBeVisible();
    await expect(sidebar.getByRole('link', { name: 'GitHub' })).toBeVisible();

    await page.getByRole('button', { name: 'Hide sidebar' }).click();
    await expect(sidebar).toBeHidden();
    await page.getByRole('button', { name: 'Show sidebar' }).click();
    await expect(sidebar.getByRole('link', { name: 'Compress PDF' })).toBeVisible();
  });

  test('remembers a collapsed desktop sidebar', async ({ page }) => {
    await page.goto('');
    await page.getByRole('button', { name: 'Hide sidebar' }).click();
    await page.reload();
    await expect(page.getByRole('button', { name: 'Show sidebar' })).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Primary' })).toBeHidden();
  });

  test('mobile sidebar opens, navigates, and closes from the backdrop or Escape', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('');
    await expect(page.getByRole('navigation', { name: 'Primary' })).toBeHidden();

    await page.getByRole('button', { name: 'Show sidebar' }).click();
    const dialog = page.getByRole('dialog', { name: 'Primary' });
    await expect(dialog.getByRole('link', { name: 'Unlock PDF' })).toBeVisible();
    await dialog.click({ position: { x: 360, y: 160 } });
    await expect(dialog).toBeHidden();

    await page.getByRole('button', { name: 'Show sidebar' }).click();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog', { name: 'Primary' })).toBeHidden();

    await page.getByRole('button', { name: 'Show sidebar' }).click();
    await page.getByRole('link', { name: 'Split PDF' }).click();
    await expect(page).toHaveURL(/.*\/split-pdf/);
    await expect(page.getByRole('dialog', { name: 'Primary' })).toBeHidden();
    await expect(page.getByRole('heading', { name: /Split PDF/i })).toBeVisible();
  });

  test('custom compression accepts up to 500 DPI', async ({ page }) => {
    await page.goto('compress');
    const dropzone = page.getByRole('button', { name: /Drop PDF files here/i });
    await dropzone.locator('input[type="file"]').setInputFiles('tests/fixtures/tiny.pdf');
    const custom = page.getByRole('button', { name: /Custom DPI/i });
    await expect(custom).toBeVisible();
    await custom.click();
    const dpi = page.getByRole('spinbutton', { name: /Resolution/i });
    await expect(dpi).toBeVisible();
    await expect(dpi).toHaveAttribute('max', '500');
    await expect(dpi).toHaveAttribute('min', '72');
  });
});
