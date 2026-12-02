import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cvDenetle, cvKoduUret, CV_UZANTILARI, CV_EN_BUYUK } from '../src/scripts/cv.ts';

test('CV için PDF, DOC, DOCX, ODT ve RTF kabul edilir', () => {
  assert.deepEqual([...CV_UZANTILARI], ['pdf', 'doc', 'docx', 'odt', 'rtf']);
  for (const ad of ['cv.pdf', 'CV.DOC', 'ozgecmis.docx', 'a.odt', 'b.rtf']) assert.equal(cvDenetle({ name: ad, size: 1000 }), null, ad);
});

test('CV seçilmezse, türü yanlışsa ya da 5 MB’ı geçerse hata kodu döner', () => {
  assert.equal(cvDenetle(null), 'bos');
  assert.equal(cvDenetle({ name: 'cv.txt', size: 10 }), 'tur');
  assert.equal(cvDenetle({ name: 'cv.exe', size: 10 }), 'tur');
  assert.equal(cvDenetle({ name: 'cv', size: 10 }), 'tur');
  assert.equal(cvDenetle({ name: 'cv.pdf', size: 0 }), 'bos');
  assert.equal(cvDenetle({ name: 'cv.pdf', size: CV_EN_BUYUK + 1 }), 'boyut');
  assert.equal(cvDenetle({ name: 'cv.pdf', size: CV_EN_BUYUK }), null);
});

test('CV kodu 6 karakterdir ve karışan harfleri içermez', () => {
  let i = 0;
  const kod = cvKoduUret(() => (i++ % 7) / 7);
  assert.match(kod, /^[A-Z0-9]{6}$/);
  assert.doesNotMatch(kod, /[01OIL]/);
  for (let n = 0; n < 200; n++) assert.match(cvKoduUret(), /^[A-HJKMNP-Z2-9]{6}$/);
});
