import test from 'node:test';
import assert from 'node:assert/strict';
import { getPresetGifs, isValidGifSource } from './gifGenerator';

test('getPresetGifs produces valid base64 GIF89a data URLs', () => {
  const presets = getPresetGifs();
  assert.equal(presets.length, 6);
  for (const preset of presets) {
    assert.ok(preset.dataUrl.startsWith('data:image/gif;base64,'));
    const b64 = preset.dataUrl.replace('data:image/gif;base64,', '');
    const header = Buffer.from(b64, 'base64').subarray(0, 6).toString('ascii');
    assert.equal(header, 'GIF89a');
  }
});

test('isValidGifSource validates data URLs and remote gif links', () => {
  assert.equal(isValidGifSource('data:image/gif;base64,R0lGODlh'), true);
  assert.equal(isValidGifSource('https://example.com/burger.gif'), true);
  assert.equal(isValidGifSource('not-a-gif'), false);
  assert.equal(isValidGifSource(''), false);
});
