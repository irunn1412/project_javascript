import { test } from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

// Pengujian normal (dua angka positif)
test('menjumlahkan dua angka positif', () => {
  const result = sum(5, 7);
  assert.strictEqual(result, 12);
});

// Pengujian jika salah satu parameter bukan angka
test('mengembalikan 0 jika salah satu parameter bukan number', () => {
  assert.strictEqual(sum('5', 7), 0);
  assert.strictEqual(sum(5, '7'), 0);
  assert.strictEqual(sum('a', 'b'), 0);
});

// Pengujian jika salah satu parameter bernilai negatif
test('mengembalikan 0 jika salah satu parameter bernilai negatif', () => {
  assert.strictEqual(sum(-3, 5), 0);
  assert.strictEqual(sum(5, -3), 0);
  assert.strictEqual(sum(-3, -5), 0);
});

// Pengujian dengan nilai nol
test('menjumlahkan angka 0 dengan angka positif', () => {
  const result = sum(0, 5);
  assert.strictEqual(result, 5);
});

// Pengujian batas angka besar
test('menjumlahkan angka besar dengan benar', () => {
  const result = sum(1000000, 2000000);
  assert.strictEqual(result, 3000000);
});

// Pengujian kedua parameter nol
test('mengembalikan 0 jika kedua angka nol', () => {
  assert.strictEqual(sum(0, 0), 0);
});
