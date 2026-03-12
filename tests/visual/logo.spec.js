---
# Test: Logo visibility in header (light and dark mode)
test('should show correct logo in light mode and dark mode', async () => {
  // Wait for logos to be present
  const logos = document.querySelectorAll('.site-logo img');

  // Check light mode logo is visible
  const lightLogo = logos[0];
  expect(lightLogo).toBeVisible);

  // Switch to dark mode
  await page.click('#theme-toggle');
  await page.waitForSelector('.dark', { timeout: 5000 });

  // Check dark mode logo is visible
  const darkLogo = logos[1];
  expect(darkLogo).toBeVisible();
});
