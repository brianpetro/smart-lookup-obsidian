import test from 'node:test';
import assert from 'node:assert/strict';
import {
  register_command_actions,
} from 'obsidian-smart-env/src/utils/command_actions.js';
import {
  build_native_menu,
  collect_native_menus,
} from 'obsidian-smart-env/src/utils/menu_actions.js';
import {
  commands,
  LOOKUP_SELECTION_COMMAND_ID,
  lookup_open_view,
  menus,
} from './open_view.js';

const smart_lookup_plugin = {
  manifest: { id: 'smart-lookup' },
};

const other_plugin = {
  manifest: { id: 'other-plugin' },
};

function create_menu() {
  const items = [];
  return {
    items,
    addItem(configure) {
      const item = {
        setTitle(title) {
          this.title = title;
          return this;
        },
        setIcon(icon) {
          this.icon = icon;
          return this;
        },
        setDisabled(disabled) {
          this.disabled = disabled;
          return this;
        },
        onClick(callback) {
          this.click = callback;
          return this;
        },
      };
      configure(item);
      items.push(item);
      return this;
    },
  };
}

test('lookup_open_view forwards a normalized query to the Lookup view', () => {
  const calls = [];
  const plugin = {
    open_lookup_view(params) {
      calls.push(params);
    },
  };

  assert.equal(lookup_open_view.call({}, {
    active: false,
    event_source: 'test',
    plugin,
    query: '  selected text  ',
  }), true);
  assert.deepEqual(calls, [{
    active: false,
    event_source: 'test',
    query: 'selected text',
  }]);

  assert.equal(lookup_open_view.call({}, {
    event_source: 'open-only',
    plugin,
  }), true);
  assert.deepEqual(calls[1], {});
  assert.equal(lookup_open_view.call({}, { query: 'selected text' }), false);
});

test('selection command adapts highlighted editor text to lookup_open_view', () => {
  const command = commands[LOOKUP_SELECTION_COMMAND_ID];
  const editor = {
    getSelection() {
      return '  highlighted text  ';
    },
  };

  assert.equal(command.context, 'editor');
  assert.equal(command.register_when({ plugin: smart_lookup_plugin }), true);
  assert.equal(command.register_when({ plugin: other_plugin }), false);
  assert.deepEqual(command.params({
    editor,
    plugin: smart_lookup_plugin,
  }), {
    plugin: smart_lookup_plugin,
    query: 'highlighted text',
  });
  assert.equal(command.when({ params: { query: 'highlighted text' } }), true);
  assert.equal(command.when({ params: { query: '' } }), false);
});

test('configured command connector opens Lookup with the selected query', () => {
  const opened = [];
  const registered_commands = [];
  const env = {
    config: {
      actions: {
        lookup_open_view: {
          action: lookup_open_view,
          commands,
        },
      },
    },
  };
  const lookup_lists = { env };
  env.lookup_lists = lookup_lists;

  const plugin = {
    app: {},
    env,
    manifest: { id: 'smart-lookup' },
    addCommand(command) {
      registered_commands.push(command);
    },
    open_lookup_view(params) {
      opened.push(params);
    },
  };

  register_command_actions(plugin);

  const command = registered_commands.find((candidate) => {
    return candidate.id === LOOKUP_SELECTION_COMMAND_ID;
  });
  const editor = {
    getSelection() {
      return '  selected query  ';
    },
  };

  assert.equal(typeof command?.editorCheckCallback, 'function');
  assert.equal(command.editorCheckCallback(true, editor, {}), true);
  assert.deepEqual(opened, []);

  assert.equal(command.editorCheckCallback(false, editor, {}), true);
  assert.deepEqual(opened, [{
    event_source: 'command:smart-lookup:smart-lookup-selection',
    query: 'selected query',
  }]);
});

test('selection editor menu opens Lookup with the highlighted query', async () => {
  const opened = [];
  const env = {
    config: {
      actions: {
        lookup_open_view: {
          action: lookup_open_view,
          menus,
        },
      },
    },
  };
  const lookup_lists = { env };
  env.lookup_lists = lookup_lists;

  const plugin = {
    manifest: { id: 'smart-lookup' },
    open_lookup_view(params) {
      opened.push(params);
    },
  };
  const menu = create_menu();

  env.smart_env_configs = { lookup: { main: plugin, opts: env.config } };
  const entries = collect_native_menus(env).get('editor-menu');
  const build = (target, selection) => build_native_menu(
    env, 'obsidian:editor-menu', target, entries, { editor: { getSelection: () => selection } },
  );
  build(menu, '  highlighted text  ');

  assert.equal(menu.items.length, 1);
  assert.equal(menu.items[0].title, 'Search selection with Smart Lookup');
  assert.equal(menu.items[0].icon, 'smart-lookup');
  assert.equal(menu.items[0].disabled, false);

  await menu.items[0].click();

  assert.deepEqual(opened, [{
    event_source: 'menu:obsidian:editor-menu:lookup_open_view',
    query: 'highlighted text',
  }]);

  const empty_menu = create_menu();
  build(empty_menu, '  ');
  assert.equal(empty_menu.items.length, 0);
});
