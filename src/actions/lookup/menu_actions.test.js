import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ActionsLoader } from 'smart-environment/loaders/actions_loader.js';
import { lookup_open_help, menus as help_menus } from './open_help.js';
import { lookup_open_settings, menus as settings_menus } from './open_settings.js';

test('lookup_open_help opens the Lookup getting started guide externally', t => {
  const opened_urls = [];
  const original_window = globalThis.activeWindow;
  globalThis.activeWindow = {
    open(url, target) { opened_urls.push({ url, target }); },
  };
  t.after(() => {
    if (original_window === undefined) delete globalThis.activeWindow;
    else globalThis.activeWindow = original_window;
  });

  assert.equal(lookup_open_help(), true);
  assert.deepEqual(opened_urls, [{
    url: 'https://smartconnections.app/smart-lookup/getting-started/',
    target: '_external',
  }]);
});

test('lookup_open_settings awaits the owning view settings method', async () => {
  let resolve_settings;
  let settings_calls = 0;
  let completed = false;
  const settings_promise = new Promise(resolve => { resolve_settings = resolve; });
  const view = {
    async open_settings() {
      assert.equal(this, view);
      settings_calls++;
      await settings_promise;
      completed = true;
    },
  };

  const action_promise = lookup_open_settings.call(view);
  assert.equal(settings_calls, 1);
  assert.equal(completed, false);
  resolve_settings();
  assert.equal(await action_promise, true);
  assert.equal(completed, true);
});

test('lookup_open_settings preserves settings failures', async () => {
  const error = new Error('Settings unavailable');
  const view = { async open_settings() { throw error; } };
  await assert.rejects(() => lookup_open_settings.call(view), err => err === error);
});

test('Help and settings are view menu actions, not result-list actions', () => {
  assert.deepEqual(help_menus, {
    'lookup:item_view_list_menu': { title: 'Help', icon: 'help-circle', order: 100 },
  });
  assert.deepEqual(settings_menus, {
    'lookup:item_view_list_menu': { title: 'Open settings', icon: 'settings', order: 90 },
  });
});

test('The environment action loader discovers both actions and their menu placements', () => {
  const plugin_dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
  const loader = new ActionsLoader({ dist_dir: plugin_dir });
  loader.scan_root(path.join(plugin_dir, 'src'));
  const config = loader.get_actions_config();
  const imports = loader.build_imports();

  for (const action_name of ['open_help', 'open_settings']) {
    const action_key = `lookup_${action_name}`;
    assert.equal(config[action_key].action_import_var, `${action_key}_action`);
    assert.equal(config[action_key].meta.menus, `${action_key}_action_menus`);
    assert.equal(imports.includes(`${action_key} as ${action_key}_action`), true);
    assert.equal(imports.includes(`menus as ${action_key}_action_menus`), true);
    assert.equal(imports.includes(`'./src/actions/lookup/${action_name}.js'`), true);
  }
  assert.equal(Object.hasOwn(config, 'lookup_menu_actions'), false);
});
