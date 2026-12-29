import test from 'node:test';
import assert from 'node:assert/strict';
import { createGoogleApi, parsePage, safeThumbnail } from '../src/integration/google-photos.js';
import { destino } from '../src/sidebar/urls.js';

test('Los álbumes conservan nombre, autorización y cursor de la cuenta actual', async (t) => {
  const ventana = globalThis.window,
    ubicacion = globalThis.location;
  try {
    globalThis.window = {
      WIZ_global_data: {
        oPEP7c: 'prueba',
        eptZe: '/_/PhotosUi/',
        SNlM0e: 'local',
        FdrFJe: 'local',
        cfb2h: 'local',
      },
    };
    globalThis.location = { origin: 'https://photos.google.com', pathname: '/u/2/' };
    const pagina = [
      [
        ['uno', { 72930366: [null, 'Viaje', null, null, null, 'permiso'] }],
        ['dos', { 72930366: [] }],
      ],
      'siguiente',
    ];
    t.mock.method(globalThis, 'fetch', async (url) => {
      if (url.searchParams.get('rpcids') === 'snAcKc')
        return Response.json([['wrb.fr', 'snAcKc', JSON.stringify([null, [], null, ['uno']])]]);
      assert.equal(url.searchParams.get('rpcids'), 'Z5xsfc');
      return Response.json([['wrb.fr', 'Z5xsfc', JSON.stringify(pagina)]]);
    });
    const api = createGoogleApi();
    assert.equal(api.accountPath, '/u/2');
    assert.deepEqual(
      await api.album({ id: 'uno', auth: 'permiso' }, null, new AbortController().signal),
      { items: [], next: null },
    );
    assert.deepEqual(await api.albums(null, new AbortController().signal), {
      items: [
        { id: 'uno', title: 'Viaje', auth: 'permiso' },
        { id: 'dos', title: 'Álbum', auth: null },
      ],
      next: 'siguiente',
    });
  } finally {
    globalThis.window = ventana;
    globalThis.location = ubicacion;
  }
});
test('Se rechazan metadatos incompletos y direcciones ilegibles', () => {
  assert.throws(() => parsePage([[['uno', {}]]], 'albums'), /Metadatos/);
  assert.equal(safeThumbnail('no es una URL'), '');
  assert.equal(destino('://incompleta', 'photo'), undefined);
});
