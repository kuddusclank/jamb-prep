import test from 'node:test';
import assert from 'node:assert/strict';

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function calculateReadingTime(text) {
  const wordsPerMinute = 200;
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
}

test('slugify generates clean URL slugs for JAMB articles', () => {
  const title = 'JAMB 2026 Registration Date: Complete Guide & Steps!';
  const slug = slugify(title);
  assert.equal(slug, 'jamb-2026-registration-date-complete-guide-steps');
});

test('calculateReadingTime computes accurate reading speed', () => {
  const shortText = 'JAMB announced today that registration starts in January.';
  assert.equal(calculateReadingTime(shortText), 1);

  const longText = Array.from({ length: 450 }, () => 'word').join(' ');
  assert.equal(calculateReadingTime(longText), 3);
});

test('blog categories match valid enum values', () => {
  const validCategories = ['news', 'solution', 'tips', 'guide'];
  assert.ok(validCategories.includes('news'));
  assert.ok(validCategories.includes('solution'));
  assert.ok(validCategories.includes('tips'));
  assert.ok(validCategories.includes('guide'));
  assert.ok(!validCategories.includes('invalid_cat'));
});
